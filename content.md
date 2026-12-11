# content.md: inhoudsplan van finnvangronsveld.be

De teksten zelf staan in `src/content/site.ts` (NL en EN). Dit bestand zegt wat er waar komt, voor wie en waarom.
Aanpassen als de structuur verandert, niet bij elke tekstwijziging.

## Bezoeker en doel
> Voorstel, door Finn na te kijken: wie komt er écht het vaakst op de site?

- **Wie:** iemand die Finn tegenkomt via LinkedIn, Instagram, een kaartje of een klant van FlipForward, en wil weten
  wie hij is voor ze hem iets vragen. Vooral: (1) een zaak of vereniging die een website zoekt, (2) een organisator
  die een dj zoekt, (3) een bedrijf of docent die een student/stagiair inschat.
- **Belangrijkste taak:** binnen een minuut zien wat Finn kan en gemaakt heeft, en hem dan een bericht sturen.
- **Wat ze moeten onthouden:** student Toegepaste Informatica die al echte projecten draait (FlipForward, DriverDash),
  met een eigen oog (fotografie, dj).

## Sitemap
Eén pagina per taal (`/nl/`, `/en/`), plus een eigen pagina per project. Volgorde = de vragen die de bezoeker na
elkaar stelt: wie is dit? → wat heeft hij gemaakt? → wat heeft hij al gedaan? → wie is hij buiten het werk? → hoe bereik ik hem?

| # | Sectie | Anker | Waarom hier |
|---|--------|-------|-------------|
| 1 | Header | `#top` | Eerste indruk: naam en eigen foto, meteen herkenbaar en persoonlijk. |
| 2 | Over mij | `#over` | Wie is dit, in twee alinea's en vier feiten, voor de bezoeker verder scrolt. |
| 3 | Projecten | `#projecten` | Het bewijs: wat hij gemaakt heeft. Hoog, want dit beslist of iemand contact opneemt. |
| 4 | Trackrecord | `#track` | De tijdlijn: school, werk en persoonlijk, voor wie wil weten hoe ver hij al staat. |
| 5 | Interesses | `#interesses` | Wat hem eigen maakt (dj, fotografie, auto's). Na het werk, want het is extra. |
| 6 | Contact | `#contact` | De belangrijkste taak. Onderaan omdat de bezoeker dan alles gezien heeft; elke sectie is via het menu ook rechtstreeks bereikbaar. |
| 7 | Footer | - | Mailadres, socials, taalwissel en terug naar boven: geen doodlopend einde. |
| - | 404 | elk onbekend adres (`dist/404.html`) | Een foutmelding met een weg terug: zegt wat er misging (de pagina bestaat niet), toont het gevraagde adres en biedt de startpagina als grote knop plus wegwijzers naar projecten, trackrecord, interesses en contact. NL, of EN als het adres met /en begint. |
| - | Projectpagina's | `/nl/projecten/<id>/`, `/en/projects/<id>/` | Per project iets meer uitleg (DriverDash, FlipForward, Skolio, FlavorChef, Ground Field). |

## Per sectie
### 1. Header
- **Doel:** zeggen wie dit is en de toon zetten (stil, eigen foto's, water/glas).
- **Voor wie:** iedereen, eerste vijf seconden.
- **Kernboodschap:** Finn Vangronsveld, en de foto's zijn van hem.
- **Interactie:** fotokiezer (vier eigen foto's), taalknop, socials, pijl naar beneden.

### 2. Over mij
- **Doel:** in één blik student + ondernemer + wie hij is buiten school.
- **Kernboodschap:** derdejaars Toegepaste Informatica aan Thomas More Geel, oprichter van FlipForward, scout, dj, fotograaf.
- **Feiten:** naam, Retie, student en ondernemer, afstuderen 2027.

### 3. Projecten
- **Doel:** tonen wat hij echt gebouwd heeft, met een link naar het werkende resultaat.
- **Voor wie:** vooral wie een website zoekt en wie hem als student/stagiair inschat.
- **Kernboodschap:** echte projecten voor echte gebruikers, van eigen app (DriverDash) tot klantensite (Ground Field).
- **Interactie:** lijst van vijf; het scherm van de laptop wisselt mee. Loopt vanzelf door, met pauzeknop.

### 4. Trackrecord
- **Doel:** het parcours tonen: school, werk, persoonlijk.
- **Kernboodschap:** jong, maar al veel gedaan (eerste klant in 2023, eigen zaak in 2026, stage gepland in 2027).
- **Interactie:** filter op soort (alles/school/werk/persoonlijk); de rest dimt; schermlezers horen hoeveel regels er overblijven.

### 5. Interesses
- **Doel:** tonen wie hij is buiten het werk, zodat de site van niemand anders kan zijn.
- **Kernboodschap:** dj en producer (hardstyle, ATLAZ Records), fotografie (Sony a7 III, reizen), auto's (chauffeur bij Get Driven).

### 6. Contact
- **Doel:** de bezoeker laat zonder omweg een bericht achter.
- **Kernboodschap:** voor een website, een dj-boeking of iets anders; mailen kan ook rechtstreeks.
- **Interactie:** formulier met naam, e-mail, onderwerp en bericht. Statussen: leeg, fout per veld met samenvatting,
  bezig (knop uitgeschakeld), verstuurd, mislukt (offline / serverfout / te traag) met een weg terug via het mailprogramma.
  Zonder formulierdienst opent het mailprogramma met het bericht erin.

### 7. Footer
- **Doel:** een einde met uitwegen: mail, socials, andere taal, terug naar boven.

## Wat nog ontbreekt
| Wat | Waar | Van wie |
|-----|------|---------|
| Bevestiging van de bezoeker en het doel hierboven | dit bestand | Finn |
| Adres van een formulierdienst (bv. Formspree, gratis) als `PUBLIC_CONTACT_ENDPOINT` in Railway | contact | Finn maakt het account |
| Uitleg per project (rol, stack, wat moeilijk was, resultaat) | projectpagina's | Finn (interview) |
| Wie de banner van de ATLAZ-fotoshoot maakte | Bronnen | Finn |
| Echte foto's voor de interesses (nu AI-beelden) | interesses | Finn, als hij dat wil |
| De fotosectie (onderweg gemaakt) | tussen interesses en contact | Finn kiest de foto's |
| Lege plekken op de vorige site (tussen haakjes) | over mij, trackrecord | interview met Finn |

## Bronnen
| Wat | Bron |
|-----|------|
| Headerfoto's (giraf, schoenen, auto, kust) | Eigen foto's van Finn, Zuid-Afrika 2026, Sony a7 III. Uitsneden gemaakt met rembg (lokaal model). |
| Foto op de 404 (vuurtoren van Cape Point) | Eigen foto van Finn, album "ZUID AFRIKA FINN". Uitsnede met rembg, drie stofvlekken weggewerkt. |
| Banner bij "Over mij" | ATLAZ-fotoshoot (huisstijl ATLAZ Records); fotograaf nog aan te vullen. |
| Beelden bij Interesses (draaitafels, camera, 911) | Gegenereerd met Google Gemini op vraag van Finn, uitgesneden met rembg. Geen echte foto's. |
| Schermbeelden van projecten | Schermafdrukken van Finns eigen sites; DriverDash met demogegevens ("Sam"). |
| Logo en woordmerk | Finns eigen huisstijl. |
| Lettertype | Archivo (Omnibus-Type), SIL Open Font License, via Fontsource. |
| Iconen (Instagram, LinkedIn, GitHub, mail, wereldbol) | Inline SVG; merklogo's van de merken zelf. Exacte bron van de lijniconen nog na te kijken. |
| Teksten | Finn, overgenomen van finnvangronsveld.be. |
