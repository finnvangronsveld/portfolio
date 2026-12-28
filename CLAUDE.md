# portfolio-liquid

Persoonlijke portfolio van Finn Vangronsveld (Retie): alles over hem (school, projecten, studentenjobs, reizen, fotografie,
dj, wie hij is). Tweetalig NL/EN. Idee: een stille site die pas leeft als je iets doet, met water/glas als materiaal.
De vorige poging staat in `PROJECTS\personal-portfolio` (enkel feiten hergebruiken, niet het 3D-ontwerp).

## Stand (9/12/2026)
Proefversie van de landing, een voorstelscherm en een footer:
1. Header: schermvullende foto, kiesbaar uit vier (giraf = standaard, schoenen op de boot, oranje auto (album-580: low angle, auto klein; door Finn zelf aangewezen), zus aan
   de kust; auto en kust NIET bijsnijden, Finn wil de foto zoals hij is) met kleine previews rechtsonder. De naam (FINN / VANGRONSVELD, even breed zoals in het woordmerk) staat ACHTER
   het onderwerp: een uitgesneden voorgrondlaag (`<id>-fg-*.webp`) ligt bovenop de tekst. De naam staat bij elke foto op
   dezelfde plek; kleurverloop en helderheid verschillen per foto (`--name-<id>-*`, `--dim-<id>` in `tokens.css`;
   `--dim` is een `brightness()` op foto EN uitsnede, zodat de uitsnede niet afsteekt). Wisselen = schuine veeg
   (clip-path, 950 ms, `src/glass/hero.ts`): oude en nieuwe lagen met dezelfde rand, na `decode()`. Keuze in
   localStorage `hero-scene`. Loopt zelf door (elke 7 s, klok = lime lijntje `hero-progress` onder de actieve preview,
   `animationend` zet de volgende); pauzeknop vooraan in de kiezer (`hero-auto` in localStorage), stil buiten beeld, in een
   verborgen tab, tijdens de intro en bij hover/focus op de previews; bij minder beweging standaard uit. Parallax: scroll-gestuurde CSS-animatie op de compositor waar de browser dat kent (`par-css`, `par-photo`/`par-name`), anders `--sy` via JS rechtstreeks in de scroll-gebeurtenis (een extra rAF deed het haperen). Zodra de naam in de navbar verschijnt, vervaagt de grote naam
   (klasse `name-gone` op `<html>`, gezet in `nav.ts`).
   Finn wil ENKEL foto's met een echt propere uitsnede. Afgevallen: kat, leeuw, kale boom, aap, groep op de rots,
   olifanten, poes, en de eerste (zijdelingse) autofoto.
   Onderaan de header: links social icons (Instagram, LinkedIn, GitHub, mail; links van finnvangronsveld.be), in het
   midden de slogan met de pijl, rechts de fotokiezer. De naam in de navbar staat in het midden van de balk.
2. Intro (`src/glass/intro.ts`): Finns logo verschijnt uit lange schetslijnen, vult zich, en vliegt dan naar zijn plek
   in de navbar terwijl het donker wegtrekt; naam, slogan en nav komen tijdens die vlucht op. Moet snappy blijven.
3. Navbar (naar het voorbeeld van sunday.ai dat Finn stuurde): bovenaan enkel het logo, gecentreerd, zonder glas. Zodra
   je ±18% van de schermhoogte gescrold hebt (of de grote naam de balk raakt) gebeurt alles in één beweging (520 ms,
   niet scrol-gekoppeld): de grote naam vervaagt (`name-gone`), het logo schuift opzij, de naam komt erachter, de hamburger
   verschijnt en het glas groeit vanuit het midden open, gelijk met het schuivende logo (clip-path op `--p`), tot de glazen druppel met lensbreking (`is-named`, `src/glass/nav.ts`). De hamburger laat een
   paneel uit de balk groeien (`.menu`, clip-path-morph, logo en kruis schuiven naar de hoeken) en een `.scrim` vervaagt
   de rest van de pagina. In het paneel: genummerde links (de link zelf schuift niet, enkel de inhoud: anders flikkerde
   de hover) en rechts per link een eigen beeld (`menuShots` in `Nav.astro`; Begin = gekozen headerfoto) dat via JS
   (`shots` in `nav.ts`) van onder over het vorige veegt; het laatste blijft staan tussen links. Sluiten: kruis, klik ernaast, Esc, een link of 120 px scrollen. Zonder JS staan er gewone
   links in een `<noscript>`. De rand van het glas is één uitgespaarde ring van 1 px (`.nav__glass::after`). Bovenaan staat rechts naast de taalknop een eigen menuknop (`.hero__tools` > `.hero__menu`, `data-menu-extra` in `nav.ts`), want de hamburger in de balk komt pas bij het scrollen (gebruikerstest 28/12). Zolang de balk geen glas heeft, laat `.nav` klikken door (`pointer-events`), behalve op het logo.
4. Voorstelscherm (`#over`): Finns banner uit de ATLAZ-fotoshoot (`G:/My Drive/ATLAZ/Brand/SOCIALS/PHOTOS/V2/BANNER.jpg`)
   over de volle breedte, de titel groot ACHTER hem (zelfde truc als de header, uitsnede `banner-fg-*.webp` via
   `scripts/banner.py`), de twee alinea's op de lege muur links en rechts, feitenrij eronder. (De lichtvlek die de cursor volgde is weer weg: Finn haatte die.) Afgekeurd: het oude portret ("kut") en de versie
   met een lichte band boven de foto ("nog altijd niet").
4b. Projecten (`#projecten`, `src/glass/projects.ts`): een CSS-3D-laptop (deksel, toetsen, trackpad, rand, schaduw) die in
   één beweging openklapt zodra hij in beeld komt (`is-ready` + `is-open`), GEEN scroll-lock (Finn wou dat niet). Je klikt
   door vijf projecten; het scherm veegt naar het volgende, de tekst wisselt mee. Zolang je niets doet loopt hij zelf door:
   het lime lijntje onder de actieve naam is een CSS-animatie (`proj-progress`, 5,5 s) en `animationend` zet het volgende
   project; pauze bij hover op de lijst. Sinds de gebruikerstest (28/12) klapt het gekozen project open onder zijn naam (`.proj__item` > `.proj__info`: uitleg, lime knop `.proj__visit` naar de site, link naar de projectpagina; zonder JS staan ze allemaal open), de rest schuift mee met een FLIP op `transform`, en na een eigen klik stopt het doorlopen (`is-picked`). Geen hover-effect op de laptop en geen blur-filters in deze sectie (Finn: mag niet laggen). Projecten en teksten uit
   finnvangronsveld.be (`site.ts` > `projects`). Schermbeelden in `public/projects`: sites via `.tmp/shots/shoot.mjs`
   (playwright-core uit `FlipForward/app` + Chrome); DriverDash = drie schermen (dashboard, statistieken, leaderboard) uit de
   Expo-app (`driverdash/native`) in demomodus: `APP_VARIANT=test npx expo export --platform web`, serveren,
   "Bekijk de demo", 360x640 @3x, naast elkaar op 1440x900 (vernieuwd 19/12). Finn wou de app zien, niet de landingspagina.
4c. Trackrecord (`#track`, `src/glass/reveal.ts`): de 13 regels van de timeline op finnvangronsveld.be (`site.ts` > `track`),
   één lijn links die meevult met de scrol, knooppunten die vollopen, open ring voor wat gepland is, filter op soort
   (alles/school/werk/persoonlijk) die de rest dimt. De fotosectie is weggehaald (komt later terug).
4c2. Galerij (`#galerij`, onder het trackrecord, verving op 19/12 de interesses die Finn "best boring" vond): naar de
   3D-marquee van Aceternity. 42 foto's uit het Google Photos-album "ZUID AFRIKA FINN" (`public/gallery/za-<albumpositie>-{480,960}.webp`,
   lijst en alt-teksten in `src/data/gallery.json`), gekozen volgens Finns regels: geen dubbels, de beste uit elke reeks
   bijna-dezelfde foto's, nooit herkenbare gezichten in het onderwerp. 8 schuine kolommen (rotateX + rotateZ) van 10 foto's,
   elke kolom 10 verder in de lijst; enkel CSS (`gal-run`, reeks twee keer, -50%). Stil tot `is-in`, stil onder de cursor
   (rest dimt, aangewezen foto vergroot), geen beweging bij "minder beweging". Waarden `--gal-*` in `tokens.css`. Enkel de
   eerste keer dat een foto voorkomt draagt hij een alt-tekst; de tweede reeks per kolom is `aria-hidden`.
4d. Opkomen: `[data-reveal]` krijgt `is-in` (reveal.ts); `.rise .l` = letters die omhoog komen, `.rv` = blokken die opkomen.
   Klasse `js` op `<html>` komt van het inline script in `Base.astro`; zonder JS staat alles er gewoon.
4e. Taal: knop met wereldbol rechtsboven in de header (scrolt mee weg), in het menu en in de footer. De wissel laadt de
   pagina NIET opnieuw (`src/glass/lang.ts`): de andere taal wordt opgehaald, enkel tekst en attributen worden vervangen
   (`sync`), de tekstblokken vervagen uit en in, URL via `pushState`. De wissel onthoudt de keuze in cookie `lang` (1 jaar).
   Eerste bezoek op `/`: `server.mjs` stuurt door (302) naar de cookie, anders de eerste van nl/en in Accept-Language,
   anders Engels. Wie rechtstreeks op `/nl/` of `/en/` binnenkomt, blijft daar. Nieuwe secties: zorg dat NL en EN dezelfde
   DOM-structuur hebben en zet het tekstblok in de `:is(...)`-lijst in `site.css`. Schuifbalk: smal en donker.
5. Footer (`.end`, `src/glass/foot.ts`): mailadres over de volle breedte met letter-rol naar lime bij hover en een
   kopieerknop (enkel met JS), daaronder drie kolommen (socials, elders + taal, Retie met live klok in Europe/Brussels)
   en een ronde knop naar boven. Daaronder de naam over de volle breedte, verloop volgt de gekozen headerfoto
   (`--end-tint-*`); de letters zijn veren die opveren onder de cursor (golf, `--end-wave`). Gordijn: de footer schuift
   mee omhoog bij het inscrollen (`end-curtain`, scroll-gestuurd, enkel met `par-css`). Footerwaarden staan als
   `--end-*` in `tokens.css`. Gsm: mailadres op twee regels, gesplitst aan de @.
5b. Cv (`/nl/cv/`, `/en/cv/`, `src/components/CvPage.astro`, tekst in `src/content/cv.ts`, stijl `src/styles/cv.css`):
   opgebouwd als een LinkedIn-profiel (banner = giraf met de naam erachter zoals `scripts/linkedin-banner.mjs`, ronde
   profielfoto over de rand, kopregel, knoppen), daaronder zijbalk (contact, vaardigheden, interesses, reizen) en
   tijdlijnen (ervaring, opleiding, projecten, scouts). Afdrukken = één A4 in dezelfde donkere stijl (`@media print`);
   breekpunten in cv.css staan onder `screen` zodat de afdruk twee kolommen houdt. Pdf's in `public/cv` maken met
   `scripts/cv-pdf.mjs` (na build + serve op 4400) en opnieuw maken na elke tekstwijziging. Profielfoto
   `public/me/avatar-*.webp` is voorlopig uitgesneden uit de ATLAZ-banner. Link "Cv" in het menu (`Nav.astro`).
   Volgt de leerstof van Communication Skills 3 (Canvas-cursus 55199, week 8b; opdracht "Updated CV, cover letter and
   e-portfolio", deadline 12/01/2027): opleiding bovenaan, omgekeerd chronologisch, actiewerkwoorden, harde en zachte
   vaardigheden apart (zachte met bewijs, nooit percentages), soort per regel (eigen zaak, studentenjob).
   Finn wil op het cv: GEEN geplande stage, GEEN reizen, GEEN interesses (enkel professioneel + opleiding), GEEN dj ("niet professioneel"; ATLAZ Records heet daar gewoon "eigen
   eenmanszaak"), FlipForward bij projecten, geen Skolio of FlavorChef. Profielfoto = foto in pak die Finn zelf aanleverde.
5c. Contact (`#contact`, tussen interesses en footer, `src/glass/contact.ts`, tekst `site.ts` > `contact`): formulier naam,
   e-mail, bericht. Verstuurt via Web3Forms (`https://api.web3forms.com/submit`, publieke `access_key` op finnvangronsveld@gmail.com;
   zonder JS gewone POST met `redirect` terug naar `#contact`). FormSubmit gaf 500/hing op 19/12 en is vervangen. Statussen: leeg (hint "alle velden verplicht"), fout per veld + samenvatting (focus
   op het eerste foute veld), laden (knop uitgeschakeld, spinner, "Bezig met versturen…"), bedankt, en fout met mailto.
   Meldingen staan in verborgen `[data-msg]`-spans zodat de taalwissel ze meeneemt. Link "Contact" in het menu.
5b. 404 (`src/pages/404.astro`, `serve` geeft `dist/404.html` met status 404 voor elk onbekend adres): de vuurtoren van
   Cape Point in de mist met de wegwijzer (South Pole, Sydney, ...), uit Finns album "ZUID AFRIKA FINN", id `vuurtoren`
   (bron `/home/user/work/vuurtoren.png`, 2400x1600). "404" groot in nachtblauw ACHTER de toren (uitsnede
   `vuurtoren-fg-*.webp` met `cutout_ai.py ... ai`; `sky` werkte niet: de toren is wit, even licht als de mist; drie
   stofvlekken weg met `despot.py`). De foto ligt in een vak dat zelf "cover" doet (container-eenheden), zodat het cijfer
   bij elke schermverhouding op dezelfde plek in de foto staat (`--err-*`, `--name-vuurtoren-*`, `--dim-vuurtoren` in
   `tokens.css`). Eronder: "Fout 404", de titel, uitleg, het gevraagde adres (enkel met JS, als tekst), de lime knop
   "Ga terug naar de startpagina" en een wegwijzer (paal met borden om en om naar links en rechts, clip-path op `::before`
   zodat de focusring heel blijft) naar projecten, trackrecord, interesses en contact. Beide talen staan in de ene
   pagina: een inline script in de head zet `l-en` als het adres met /en begint; de taalknop wisselt de blokken zonder
   herladen (geen `lang.ts`). Zonder JS: NL met een gewone link naar `/en/`. `Base.astro` heeft daarvoor `bare` (geen
   intro, glas, skiplink of scripts; de scripts van de hoofdpagina staan nu in `src/layouts/SiteScripts.astro`).
6. Kleur: donkerblauw uit Finns huisstijl als basis, lime als accent (het bruin van eerst vond hij lelijk).

Wat Finn afkeurde (niet opnieuw doen): de zandkleurige layout met losse afdrukken ("lelijk"), een trage intro met
laadlijn en cirkel ("mega kut"), de overgang waarbij je door het logo naar de site zoomt ("kut"), bruine sitekleur,
een navbar die half gevormd blijft hangen bij een beetje scrollen, een donkere rand rond het glas, het font Bricolage Grotesque ("basisfont beu"), een te grote naam.
Finn kijkt mee in Zen (Firefox): altijd ook de Firefox-weg van de lens nakijken (`?lens=clone` dwingt die af in Chrome).

Huisstijl: `G:\My Drive\Finn Vangronsveld5 LOGO` (SVG van het icoon, PNG's van het woordmerk). Het icoon staat in
`src/components/Logo.astro` en `public/favicon.svg`.

Basisinhoud: finnvangronsveld.be is de recentste bron (3e jaar Toegepaste Informatica Thomas More Geel, afstuderen 2027;
oprichter FlipForward; ATLAZ Records sinds feb 2026; chauffeur bij Get Driven sinds nov 2025; stage VanRoey Turnhout
maart 2027 gepland; 15 jaar scouts waarvan 4 als leider; dj sinds sept 2023, hardstyle; Sony a7 III; reizen Marokko 2023,
Zuid-Korea 2023 (Wereldjamboree), Bali en Java 2024, Zuid-Afrika 2026; project DriverDash; skills Java, C#, .NET, PHP,
Python, React, SQL). Die site heeft nog lege plekken tussen haakjes: dat zijn de vragen voor het interview.

## Stack en structuur
- Astro 7 + TypeScript, geen UI-framework. Statische HTML per taal: `src/pages/{nl,en}/index.astro`, `/` stuurt door naar `/nl/`.
- `src/components/Page.astro` is de pagina, `src/layouts/Base.astro` de schil (intro-overlay, SVG-filter `#drop`, scripts).
- `src/content/site.ts`: alle zichtbare tekst per taal (nu proeftekst).
- `src/styles/{tokens,base,site}.css`: alle kleuren en fonts via tokens in `tokens.css`. Font lokaal via Fontsource:
  Archivo Variable (breed en zwaar voor koppen, `wdth` 125 / 900; gewoon voor tekst).
- `src/glass/nav.ts`: bouwt een verplaatsingskaart (canvas naar PNG) voor `feDisplacementMap` (filter `#drop` in Base)
  en zet `--p` (0..1) op de nav volgens de scrolpositie. Chromium zet het filter op de achtergrond
  (`backdrop-filter: url(#drop)`, klasse `glass-warp`); Firefox/Zen/Safari krijgen mat glas (gewone backdrop-blur, klasse `glass-blur`): de
  meescrollende kopie met lens haperde bij scrollen en bestaat enkel nog achter `?lens=clone` (klasse `glass-clone`). Instellingen: `BEZEL`, `STRENGTH`, `DISTANCE`.
- `src/glass/intro.ts` + de `intro-*`-regels in `site.css`: de intro. Klasse `intro` komt van een inline script in de head
  (niet bij "minder beweging", niet na een taalwissel); `intro-go` start het opkomen van de inhoud.
- `src/liquid/`: onafgewerkte motor voor een vrij bewegend waterwezen (WebGL2-shader, renderer, stoffen, geluid).
  Wordt nu nergens geladen. `director.ts`, `sim.ts` en `main.ts` bestaan nog niet of zijn leeg.
- `scripts/cutout_ai.py <id> <foto> <ai|sky> [uitsnede|-] [focus]` (focus = vak rond een klein onderwerp, geeft een veel fijner masker; masker wordt verhard en 1 px ingekrompen) maakt een headerfoto plus voorgrondlaag (`ai` = rembg, lokaal model;
  `sky` = alles wat donkerder is dan de lucht). Venv in `.tmp/venv` (`pip install "rembg[cpu]" pillow numpy`).
  `scripts/extend_sky.py` rekt de egale lucht bovenaan uit om een onderwerp omlaag te schuiven (gebruikt voor de kale boom).
  `scripts/cutout.mjs` is de oudere versie voor de giraf.
- `originals/afrika/` (niet in git; `afrika-NNN` = nummering van een onvolledige eerste doorloop, `album-NNN` = positie in het volledige album van 731, lijst in `.tmp/saf/full.json`, ophalen met `.tmp/saf/get.py`; schoenen = album-700, auto = afrika-326, kust = WALLPAPERS SAF-557): 38 gekozen foto's uit Finns Google Photos-album "ZUID AFRIKA FINN" (2400 px breed),
  zonder herkenbare gezichten van anderen. Nummer in de bestandsnaam = positie in het album. Headerfoto's: 168 en 220.
- `scripts/photos.mjs`: verkleint een selectie uit `G:\My Drive\Afbeeldingen\WALLPAPERS\DESKTOP` naar `public/photos`
  (WebP, 480/960/1600/2400) en schrijft `src/data/photos.json`. Originelen nooit in de repo.
  `scripts/contact.mjs <map> <uit.jpg>` maakt een contactblad om foto's te kiezen.

## Draaien
- `npm run dev` (poort 4321), `npm run build`, `npm run photos`.

## Conventies
- Hallmark-vloer: geen letterlijke kleuren of fonts buiten `tokens.css`, enkel `transform`/`opacity`/`filter`/`clip`/`mask`
  animeren, alles zichtbaar zonder JS, `prefers-reduced-motion` gerespecteerd.
- Geen verzonnen feiten over Finn. Tekst in Vlaams Nederlands en Engels, geen slogans.
- Gsm is een eigen layout; altijd nakijken op 360 tot 430 px.

## Open
- Tweakit.ai (assets die Finn vet vindt): catalogus met login en credits; Finn moet zelf inloggen en zeggen welke
  assets hij wil. Niet zelf een account maken of credits uitgeven.
- Glas: in Chrome nagekeken via beide wegen; in Zen kijkt Finn zelf na.
- Interview met Finn per thema (hij wil uitgebreid bevraagd worden), daarna echte inhoud in `src/content`.
- Beslissen of het vrij bewegende waterwezen (`src/liquid`) er nog komt, of dat het glas van de navbar de richting wordt.
- Geluid: bronnen (enkel CC0) eerst aan Finn voorleggen, pas daarna downloaden; `CREDITS.md` bijhouden.
- De lens-kopie is nog niet in echte Firefox/Zen en Safari nagekeken, enkel afgedwongen in Chrome.
- De breedteverhouding van de naam (0.316 / 0.0905 in `site.css`) is opgemeten voor Archivo; bij een ander font opnieuw meten.
- Git: repo `finnvangronsveld/portfolio` (privé, branch main), eerste commit 9/12/2026. De oude repo's heten nu
  `old-portfolio-2026` (daaruit draait wellicht de huidige finnvangronsveld.be op Railway), `old-portfolio-personal`, `old-portfolio-v1`.
- Hosting (live sinds 9/12/2026): Railway-project `portfolio-2026`, service `lab-main` bouwt uit `finnvangronsveld/portfolio`
  (main, auto-deploy bij push) en draagt finnvangronsveld.be + www. Build/start via `railway.json` (`npm run build`,
  `npm run start` = `node server.mjs`). CLI: `npx @railway/cli@latest` (ingelogd). De bronrepo wijzigen kan enkel in het dashboard.
  De testservice `portfolio` is weer verwijderd; `web` en `lab-preview` zijn nog de oude.
  Nog te doen op de live site: `/unslop` met storyvideo, echte teksten, SEO/GEO-standaard (robots, security.txt, headers).
- `scripts/linkedin-banner.mjs` (dev-server moet draaien) maakt `exports/linkedin-banner.png` (4752 x 1188); `--top/--nx/--ny/--nw` als opties.
- `scripts/despot.py <id> <x> <y> <straal>` haalt een stofvlek uit de lucht in alle breedtes van een headerfoto (gedaan voor
  giraf en schoenen, zelfde sensorvlek rechtsboven; onbewerkte versies in `.tmp/backup-photos`).
- Let op bij CSS: altijd de GEBOUWDE site nameten (`npm run build` + `npx serve dist`), niet enkel dev. De minifier plakte
  `animation-timeline` in de `animation`-shorthand (ongeldig, dus live geen parallax); die staat daarom in een aparte regel.
- `/` stuurt door met een echte 302 uit `server.mjs` (serve-handler + compression, vervangt `serve dist`), naar de taal
  van de bezoeker. `src/pages/index.astro` doet hetzelfde in de browser, enkel voor dev en `npx serve dist`.
- Wissel op het laptopscherm = schuiven met `transform` (geen `clip-path`: liep mis in Zen binnen de 3D-context).
  De titel van de wisselsecties schaalt met `cqi` op `.proj__head`, zodat hij nooit afgesneden wordt.
- Nog niet gedaan: graphify, sloplint.
