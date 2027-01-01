# Matikkaraketti

Made-pilkin päätöksentuki kahdelle Seinäjoen seudun tekojärvelle: **Kyrkösjärvi** ja **Hirvijärvi**. Järvi valitaan yläpalkista. Päivän paras alue tunneittain tänään ja huomenna, aikataulu, kaikki vaikuttavat tekijät näytön tasoineen, made-pilkkiohje ja jääturva.

Sovellus on yksi HTML-tiedosto (`index.html`), joka toimii puhelimen selaimessa. Lisää aloitusnäytölle selaimen valikosta. Asetukset (vertailutaso, jää, alue) tallentuvat järvikohtaisesti.

## Datalähteet

| Lähde | Mitä | Käyttö |
|---|---|---|
| Ilmatieteen laitos, avoin data (CC BY 4.0) | Ennuste järven kohdalle, havainnot (Seinäjoki lentoasema), vuorokausilämpö | Haetaan selaimessa |
| Open-Meteo | Varaennuste | Haetaan selaimessa |
| SYKE Hydrologiarajapinta | Kyrkösjärvi: vedenkorkeus (4200410), täyttökanavan ja lähtövirtaama. Hirvijärvi: vedenkorkeus (4400210), Hirvikoski + Nurmonjoki, Varpulan juoksutus | Haetaan selaimessa |
| C-MAP Genesis Social Map | Syvyys ja pohjan kovuus 25 m ruuduin | Luettu kuvista, upotettu tiedostoon |
| Järvihärveli, hazor.iki.fi/ice/danger (Sentinel-2, Landsat; CC BY 4.0) | Heikon jään alueet | Luokiteltu ruuduille, upotettu tiedostoon |
| Kyrönjoen Koskihäjyt | Kyrkösjärven saarten nimet | Aluenimissä |
| Etelä-Pohjanmaan ELY-keskus | Hirvijärven rakenne, tulo- ja lähtöreitit, happitilanne | Teksteissä ja painotuksissa |
| OpenStreetMap, Esri, MML | Taustakartat | Karttatiilet |

Jos haku epäonnistuu, sovellus käyttää viimeksi tähän puhelimeen haettuja arvoja ja näyttää hakuajan. Jos niitä ei ole, käytetään sovellukseen upotettua 20.12.2026 tallennetta.

## Ilman kenttää (v3.1, 23.12.2026)

Avaa sovellus kerran kentän alueella, niin se aukeaa myös jäällä ilman kenttää (`sw.js`). Sivu, Leaflet-karttakirjasto (`leaflet/`, versio 1.9.4, BSD-2) ja kuvakkeet tallentuvat puhelimeen, samoin viimeksi haettu sää ja vedenkorkeus järvittäin. Hae siis kummankin järven tiedot ennen lähtöä. Taustakarttaa ei tallenneta: ilman kenttää näkyvät omat syvyys- ja pisteruudut.

`sw.js` poistaa vain omat `matikkaraketti-`-alkuiset välimuistinsa, koska välimuisti on yhteinen kaikille lohirosvo.github.io-sovelluksille.

## Rajoitukset

- Malli on arvio. Jään paksuus mitataan aina itse.
- Syvyys on luettu kartan värisävyistä (Kyrkösjärvi noin ±0,4 m, Hirvijärvi metrin vyöhykkeistä interpoloituna noin ±0,5 m). Kovuuserot ovat pieniä.
- Kartan vertailutaso on oletuksena Kyrkösjärvellä 81,60 m (MML:n maastokartta, N2000) ja Hirvijärvellä 88,70 m; vaihda Asetuksissa oman kartan tekokorkeuteen. SYKE:n lukemat ovat N43-järjestelmässä: Kyrkösjärvellä niihin lisätään SYKE:n tasokorjaus +0,53 m (Hydrologiarajapinta, VedenkTasoTieto, 1.1.2027).
- Virtapaikkojen vaara-alue lasketaan 14 vrk:n suurimmasta virtaamasta, koska virran ohentama jää ei kasva takaisin heti (14 vrk on oletus).
- Jääarvio on pakkassumma, josta suojapäivien lämpösumma on vähennetty (Seinäjoen lentoasema). FMI:n vuorokausihaku vastaa ajoittain tyhjää: varalähde on Pilkkitutkan hakuajon `lampohistoria` (`../pilkkitutka/data/pilkki.json`), ja vanhentuneista lämpötiedoista varoitetaan.
- Oma jäämittaus on voimassa 7 vrk mittauspäivästä; sen jälkeen sovellus pyytää mittaamaan uudelleen.
- Sovellus päivittyy itse, kun se tulee näkyviin ja päivä on vaihtunut tai tiedot ovat yli 30 min vanhoja.
- Hirvijärven tulovirtaamaa (Kylmäkosken kanava) ei mitata. Se lasketaan vesitaseesta: lähtö − Varpula + pinta-ala × pinnan muutos (7 vrk). Lähtömittaus voi sisältää Nurmonjoen ohivirtaaman, jolloin arvio on yläkanttiin.
- Virtapaikat ja satelliittiaineiston 10+ päivän heikon jään alueet on suljettu pois; 2–9 päivän alueet on painotettu alas.
