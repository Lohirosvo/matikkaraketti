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

Jos haku epäonnistuu, sovellus käyttää 20.12.2026 tallennettuja arvoja ja näyttää siitä merkin.

## Rajoitukset

- Malli on arvio. Jään paksuus mitataan aina itse.
- Syvyys on luettu kartan värisävyistä (Kyrkösjärvi noin ±0,4 m, Hirvijärvi metrin vyöhykkeistä interpoloituna noin ±0,5 m). Kovuuserot ovat pieniä.
- Kartan vertailutaso on oletuksena Kyrkösjärvellä 81,20 m ja Hirvijärvellä 88,70 m; vaihda Asetuksissa oman kartan tekokorkeuteen.
- Hirvijärven tulovirtaamaa (Kylmäkosken kanava) ei mitata. Se lasketaan vesitaseesta: lähtö − Varpula + pinta-ala × pinnan muutos (7 vrk). Lähtömittaus voi sisältää Nurmonjoen ohivirtaaman, jolloin arvio on yläkanttiin.
- Virtapaikat ja satelliittiaineiston 10+ päivän heikon jään alueet on suljettu pois; 2–9 päivän alueet on painotettu alas.
