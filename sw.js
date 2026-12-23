/* Matikkaraketti – service worker v1 (23.12.2026)
   Sovellus aukeaa jäällä ilman kenttää: sivu, Leaflet ja kuvakkeet tallennetaan puhelimeen.

   Sivu haetaan verkosta ensin; jos vastaus ei tule 4 sekunnissa tai kenttää ei ole, avataan tallennettu sivu.
   Säätä ja vedenkorkeutta EI tallenneta täällä: sivu muistaa itse viimeksi haetut arvot ja kertoo niiden iän.
   Karttatiiliä ei tallenneta (OpenStreetMapin ehdot): ilman kenttää näkyvät syvyys- ja pisteruudut ilman taustakarttaa.

   Välimuisti on yhteinen kaikille lohirosvo.github.io-sovelluksille, joten siivous koskee VAIN omaa etuliitettä.
   VERSIO: nosta, kun jokin alla luetelluista tiedostoista (muu kuin index.html) muuttuu. */
'use strict';
const ETULIITE = 'matikkaraketti-';
const VERSIO = ETULIITE + 'v1';
const ODOTUS_MS = 4000;
const TIEDOSTOT = ['./', './index.html', './leaflet/leaflet.js', './leaflet/leaflet.css', './leaflet/images/layers.png', './leaflet/images/layers-2x.png',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon-32.png', './favicon.ico'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIO).then(c => c.addAll(TIEDOSTOT.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith(ETULIITE) && n !== VERSIO).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  const oma = () => caches.open(VERSIO);

  if (e.request.mode === 'navigate') {
    const verkko = fetch(e.request).then(async r => {
      // vain itse sovellussivu talteen (matikkaraketti.html on pelkkä uudelleenohjaus)
      if (r.ok && !r.redirected && /\/(index\.html)?$/.test(url.pathname)) { const c = await oma(); await c.put('./index.html', r.clone()); }
      return r;
    });
    e.waitUntil(verkko.catch(() => {}));
    e.respondWith((async () => {
      const talletettu = () => oma().then(c => c.match('./index.html'));
      try {
        const r = await Promise.race([verkko, new Promise(ok => setTimeout(() => ok(null), ODOTUS_MS))]);
        if (r) return r;
        return (await talletettu()) || verkko;
      } catch (err) {
        return (await talletettu()) || Response.error();
      }
    })());
    return;
  }
  e.respondWith(oma().then(c => c.match(e.request, { ignoreSearch: true })).then(m => m || fetch(e.request)));
});
