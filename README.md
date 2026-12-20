# Matikkaraketti

Made-pilkin päätöksentuki Kyrkösjärvelle (Seinäjoki): päivän paras alue tunneittain tänään ja huomenna, aikataulu, kaikki vaikuttavat tekijät näytön tasoineen, made-pilkkiohje ja jääturva.

Sovellus on yksi HTML-tiedosto (`index.html`), joka toimii puhelimen selaimessa. Lisää aloitusnäytölle selaimen valikosta.

## Datalähteet

| Lähde | Mitä | Käyttö |
|---|---|---|
| Ilmatieteen laitos, avoin data (CC BY 4.0) | Ennuste, havainnot (Seinäjoki lentoasema), vuorokausilämpö | Haetaan selaimessa |
| Open-Meteo | Varaennuste | Haetaan selaimessa |
| SYKE Hydrologiarajapinta | Vedenkorkeus (4200410), täyttökanavan virtaama, lähtövirtaama | Haetaan selaimessa |
| C-MAP Genesis Social Map | Syvyys ja pohjan kovuus 25 m ruuduin | Luettu kuvista, upotettu tiedostoon |
| Järvihärveli, hazor.iki.fi/ice/danger (Sentinel-2, Landsat; CC BY 4.0) | Heikon jään alueet | Luokiteltu ruuduille, upotettu tiedostoon |
| Kyrönjoen Koskihäjyt | Saarten nimet | Aluenimissä |
| OpenStreetMap, Esri, MML | Taustakartat | Karttatiilet |

Jos haku epäonnistuu, sovellus käyttää 20.12.2026 tallennettuja arvoja ja näyttää siitä merkin.

## Rajoitukset

- Malli on arvio. Jään paksuus mitataan aina itse.
- Syvyys on luettu kartan värisävyistä (noin ±0,4 m), kovuuserot ovat pieniä.
- Kartan vertailutaso on oletuksena 81,20 m; vaihda Asetuksissa oman kartan tekokorkeuteen.
- Virtapaikat (täyttökanavan suu ja pääuoma, Kurkku, voimalaitoksen otto) ja satelliittiaineiston 10+ päivän heikon jään alueet on suljettu pois; 2–9 päivän alueet ja lämpövoimalan edusta on painotettu alas.
