# Ontwerpverslag: finnvangronsveld.be

> Opzet. Wat hier staat, komt uit de notities van het project (`CLAUDE.md`) en uit de controles van december 2026.
> Stukken met **[aanvullen]** moet Finn zelf schrijven of met screenshots aanvullen; zet de beelden in `docs/verslag/img/`.

## 1. Voor wie is de site, en wat moet die bezoeker kunnen doen?
**[aanvullen: bevestig of verbeter de brief in `content.md`]**

Een persoonlijke portfolio voor wie Finn wil inschatten voor ze hem iets vragen: een zaak die een website zoekt
(FlipForward), een organisator die een dj zoekt (ATLAZ Records), of een bedrijf of docent die een student bekijkt.
De belangrijkste taak: snel zien wat hij gemaakt heeft en hem een bericht sturen.

Live: https://finnvangronsveld.be · Code: https://github.com/finnvangronsveld/portfolio

| Desktop | Gsm (360 px) |
|---|---|
| ![Header op desktop](verslag/img/desktop-header.jpg) | ![Header op gsm](verslag/img/gsm-header.jpg) |

## 2. Welke richtingen verkende ik, en waarom deze?
**[aanvullen: screenshots van elke richting naast elkaar, en welke AI-tool welke richting voorstelde]**

1. **3D-portfolio** (vorige poging, `PROJECTS/personal-portfolio`): een site rond een 3D-scène. Enkel de feiten zijn
   hergebruikt. **[aanvullen: waarom afgevallen]**
2. **Zandkleurige layout met losse afdrukken**: foto's als prints op papier. Afgevallen: "lelijk", en het paste niet
   bij de donkerblauwe huisstijl.
3. **Een vrij bewegend waterwezen** (`src/liquid`, WebGL): een figuur van water dat over de pagina beweegt.
   Nooit afgewerkt; het glas van de navbar werd de richting. **[aanvullen: waarom]**
4. **Gekozen: een stille site met glas en water als materiaal.** Eigen foto's schermvullend, de naam áchter het
   onderwerp, een navbar als glazen druppel die het beeld eronder breekt. Gekozen omdat het past bij de huisstijl
   (donkerblauw + lime), de eigen foto's centraal zet en zonder animatie toch leesbaar blijft.

## 3. Welke keuzes maakte ik zelf?
Telkens een voor en na. **[aanvullen: screenshots voor/na]**

| Keuze | Voor | Na | Waarom |
|---|---|---|---|
| Sitekleur | bruin | donkerblauw uit de eigen huisstijl, lime als accent | Bruin vond ik lelijk; de huisstijl is donkerblauw. |
| Lettertype | Bricolage Grotesque | Archivo, breed en zwaar voor koppen | Te gewoon ("basisfont beu"); Archivo lijkt op mijn woordmerk. |
| Intro | trage intro met laadlijn en cirkel, daarna door het logo inzoomen | logo uit schetslijnen dat naar de navbar vliegt | Een bezoeker wil niet wachten; de intro moet snappy zijn. |
| Headerfoto's | ook kat, leeuw, aap, olifanten, ... | enkel foto's met een propere uitsnede | De naam staat achter het onderwerp; een slordige rand verraadt de truc. |
| Portret bij "Over mij" | los portret | banner uit de ATLAZ-fotoshoot, titel erachter | Het portret beviel me niet; de banner herhaalt het idee van de header. |
| Cursoreffecten | lichtvlek en lens die de cursor volgen | weg | Vond ik niets; bovendien werkt het niet op gsm. |
| Laptop bij projecten | scroll-lock | klapt open zonder de scroll te blokkeren | Ik wou de scroll niet blokkeren. |
| Automatisch doorlopen | liep altijd door | pauzeknop erbij, en pauze bij hover of focus | Toegankelijkheid (WCAG 2.2.2): bewegende inhoud moet je kunnen stoppen. |
| Lijst met projecten | niet-actieve namen op 38 % | 55 % | Contrast was 3,3:1, nu boven 4,5:1. |
| Klikzones | fotokiezer en iconen 38 tot 40 px | overal minstens 44 px; op smalle gsm elk op een eigen rij | Eis van de opdracht; op 320 px pasten ze niet meer naast elkaar. |
| Losse waarden | px, rem en kleurcodes verspreid in `site.css` | alles via tokens in `tokens.css` | Eén bron, zodat een nieuwe pagina vanzelf klopt. |

## 4. Wat liep er mis, en hoe loste ik het op?
- **Parallax werkte lokaal, niet live.** De minifier plakte `animation-timeline` in de `animation`-shorthand, die de
  browser dan volledig negeerde. Opgelost door de tijdlijn in een aparte regel te zetten; sindsdien test ik altijd de gebouwde site.
- **Wissel op het laptopscherm liep mis in Zen (Firefox).** Een `clip-path`-overgang in een 3D-context werd fout getekend.
  Vervangen door schuiven met `transform`.
- **Glas in Firefox haperde bij scrollen.** De meescrollende kopie met lens werd vervangen door mat glas (blur); de lens blijft in Chromium.
- **Contactformulier zonder server.** De site is statisch. Met een formulierdienst gaat het bericht via `fetch`; zonder
  opent het mailprogramma met het bericht erin, zodat de bezoeker nooit vastloopt.
  | Fouten bij versturen | Server onbereikbaar |
  |---|---|
  | ![Fouten](verslag/img/desktop-contact-fouten.jpg) | ![Mislukt](verslag/img/gsm-contact-mislukt.jpg) |
- **Test met iemand anders: [aanvullen].** Laat een of twee mensen zonder hulp "stuur Finn een bericht over een website"
  doen. Noteer waar ze twijfelden en wat ik aanpaste.

## Gebruikte tools en modellen
| Tool | Waarvoor |
|---|---|
| Claude Code (Anthropic, o.a. Claude Opus) | Code schrijven en nakijken, controles (contrast, klikzones, 320 px), deze opzet. **[aanvullen: welke modellen nog]** |
| Google Gemini | De beelden bij Interesses (draaitafels, camera, 911) genereren. |
| rembg (lokaal model) | Uitsneden van de headerfoto's, de banner en de interessebeelden. |
| Playwright + axe-core | Schermafdrukken van projecten en verslag, toegankelijkheidscontrole. |
| **[aanvullen]** | Welke AI-tools gaven de drie richtingen? |
