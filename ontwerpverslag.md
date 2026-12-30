# Ontwerpverslag: finnvangronsveld.be

Individuele opdracht UI/UX, Thomas More 2026-2027. Live: https://finnvangronsveld.be · Repo: https://github.com/finnvangronsveld/portfolio
Bij dit verslag horen het [inhoudsplan](content.md), de [werkafspraken voor AI-tools](AGENTS.md) en het [design system](src/styles/tokens.css), allemaal in de repo.

---

## 1. Voor wie, en wat moet die kunnen?

**Bezoeker:** iemand die beslist of hij met mij wil samenwerken. Dat is een recruiter of stagebegeleider bij een IT-bedrijf
(stage in maart 2027, eerste job na mijn afstuderen), of een kleine ondernemer die een website zoekt bij FlipForward.
Ze komen via LinkedIn, mijn cv of een mail, vaak op hun gsm.

**Wat moet die kunnen:** binnen twee minuten weten wie ik ben, zien wat ik al gebouwd heb, en me een bericht sturen.

**Hoofdtaak:** *"Kies een project van Finn dat je leuk vindt en open de website ervan. Ga daarna terug en stuur hem via het contactformulier een vraag over dat project."*

![Het voorstelscherm: wie ik ben, in twee alinea's en een feitenrij](docs/ontwerpverslag/04-voorstelscherm.jpg)

## 2. Welke richtingen heb ik verkend, en waarom deze?

Vier versies, elk vanuit een ander idee. Allemaal gebouwd met AI (zie onderaan), elk in een eigen repo.

![Vier richtingen naast elkaar, desktop boven en gsm onder](docs/ontwerpverslag/01-richtingen.jpg)

| # | Idee | Wanneer | Waarom niet / waarom wel |
|---|---|---|---|
| 1 | **Planet board**: de aarde vanuit de ruimte, menu links, "Hi, I'm Finn" | mrt – okt 2026 | Mijn vertrekpunt. Zag eruit als een sjabloon, en de ruimte had niets met mij te maken. |
| 2 | **Launch from Retie**: mijn leven als 3D-vlucht door het zonnestelsel, elke planeet een thema | okt 2026 | Spectaculair, maar zwaar: op gsm traag (veel JavaScript voor three.js), en een recruiter moet eerst een intro uitzitten voor hij iets leest. |
| 3 | **Choose your character**: startscherm als een game (Personal, Education, Professional) | nov – dec 2026 | Speels en eigen, maar de bezoeker moet eerst kiezen voor hij iets ziet. Dat is een drempel voor iemand met twee minuten. |
| 4 | **Stil en fotografisch**: mijn eigen foto schermvullend, mijn naam achter het onderwerp, glas als materiaal | sinds dec 2026 | **Gekozen.** Je ziet meteen wie ik ben en wat ik doe, zonder intro of keuze. De foto's zijn van mij, dus het voelt als mijn site en niet als een thema. |

Wat ik uit de vorige richtingen meenam: de eerlijke feiten (tijdlijn, projecten) en het idee dat de site pas beweegt als jij iets doet.

## 3. Welke keuzes maakte ik zelf? Waar schoot AI tekort?

AI maakte snel veel voorstellen. De keuzes hieronder heb ik zelf gemaakt, vaak tegen het eerste voorstel in.

- **Kleur:** AI kwam eerst met zand- en bruintinten en losse "afdrukken". Ik vond dat lelijk. Nu is het donkerblauw uit mijn
  eigen huisstijl, met lime als enige accent.
- **Lettertype:** het eerste voorstel was Bricolage Grotesque. Dat zie je overal. Nu is het Archivo, breed en zwaar, zoals mijn woordmerk.
- **Intro:** een trage intro met een laadlijn en een cirkel, en een overgang waarbij je door het logo de site in zoomt.
  Allebei geschrapt. De intro is nu kort: het logo tekent zich en vliegt naar de navbar.
- **Foto's:** AI stelde foto's voor met een slordige uitsnede (kat, leeuw, olifanten). Ik hield enkel foto's waar de naam
  echt mooi achter het onderwerp valt (de giraf, de schoenen, de auto, de kust).
- **Interesses werd een galerij:** de sectie met dj, fotografie en auto's had beelden die AI (Gemini) maakte. Ik vond ze
  saai en niet van mij. Nu staat er een galerij met 42 van mijn eigen foto's uit Zuid-Afrika, gekozen zonder dubbels en
  zonder herkenbare gezichten.
- **Beweging:** geen scroll-lock bij de laptop met projecten, geen lichtvlek die de cursor volgt, geen blur in die sectie.
  Het moet vlot blijven, ook op een gewone laptop.
- **Toegankelijkheid en design system:** een automatische controle vond nog fouten die er bij het bouwen in sloten.
  Ik liet die oplossen zonder dat het ontwerp veranderde:

![Voor en na op 320 px: het mail-icoon en de laatste foto vielen van het scherm](docs/ontwerpverslag/02-320px-voor-na.jpg)

  - op 320 px vielen het mail-icoon en de laatste foto van het scherm (zie hierboven: links voor, rechts na);
  - de fotokiezer, de scrolpijl en de filterknoppen waren kleiner dan 44 px;
  - niet-actieve projectnamen haalden maar 3,3:1 contrast, nu boven 4,5:1;
  - zo'n 170 losse maten (in px en rem) staan nu als tokens met een naam in één bestand met design tokens.

## 4. Wat liep mis, en hoe loste ik het op?

**Tijdens het bouwen**
- **Het contactformulier verstuurde niets.** De eerste dienst (FormSubmit) gaf een serverfout of antwoordde niet, en de knop
  bleef "bezig". Opgelost: overgestapt naar Web3Forms, en na 15 seconden verschijnt er een foutmelding met mijn mailadres.
- **De parallax werkte lokaal, maar niet live.** Bij het bouwen voegde de minifier twee CSS-regels voor de animatie samen tot één ongeldige regel. Die staat
  nu apart, en ik test altijd de gebouwde site, niet enkel de dev-server.
- **Een wegwijzer op de 404-pagina liep dood.** Na het vervangen van Interesses door de galerij wees hij nog naar een
  sectie die niet meer bestond, zonder tekst. Hij wijst nu naar de galerij. Een tweede controle vond ook dat het logo daar
  maar 26 px breed was; nu is dat 44 px.
- **Het glas haperde in Firefox.** De lens met brekend licht werkt enkel in Chrome. Firefox en Safari krijgen nu mat glas.

![Het contactformulier in al zijn statussen: leeg, fout per veld, ongeldig mailadres, laden, verstuurd, mislukt](docs/ontwerpverslag/03-formulier-statussen.jpg)

**Gebruikerstest**

Op 28/12/2026 deed één persoon de hoofdtaak terwijl ik toekeek zonder te helpen. Het volledige [draaiboek van de test](gebruikerstest.md) staat in de repo.

| | Tester |
|---|---|
| Wie | mijn mama, geen IT-achtergrond |
| Toestel | haar laptop, in de browser |
| Site gevonden? | ja, heel snel |
| Project gevonden en geopend? | ja, Skolio, maar niet meteen (zie hieronder) |
| Bericht gestuurd? | ja, het formulier in één keer juist ingevuld en verstuurd |

**Wat ik zag**
1. Ze klikte eerst op het logo bovenaan, omdat ze dacht dat dat het menu was. Bovenaan de pagina is er geen menuknop: de
   hamburger verschijnt pas als je scrolt.
2. Ze scrolde, vond Projecten en klikte op Skolio. Er leek niets te gebeuren: enkel het beeld op de laptop wisselde.
3. Daarna zag ze de link naar de site, maar die stond helemaal onderaan, los van de naam. Ze vond dat wat vergezocht.
4. Om terug te gaan en contact op te nemen, gebruikte ze de hamburger en daarna Contact. Het formulier liep zonder fouten.

**Wat ik aanpaste**
- **Menuknop bovenaan.** Naast de taalknop rechtsboven staat nu een hamburger die hetzelfde menu opent. Zo is het menu
  bereikbaar van bij het eerste scherm. Op een smalle gsm toont de taalknop enkel de wereldbol, zodat alles naast het
  logo past. (Bij het nakijken bleek ook dat de lege balk bovenaan klikken op de taalknop tegenhield op een gsm. Dat is
  mee opgelost.)

![Voor en na: rechtsboven staat nu een menuknop naast de taalknop](docs/ontwerpverslag/05-menuknop-voor-na.jpg)

- **Het gekozen project klapt open.** Klik je op een project, dan opent het onder zijn naam: een korte uitleg, een lime
  knop "Bekijk de site" en de link naar de projectpagina. De andere namen schuiven vloeiend mee. Kies je zelf een project,
  dan stopt het automatisch doorlopen, zodat wat je koos open blijft.

![Voor en na: de link stond onderaan, nu klapt het gekozen project open met een knop naar de site](docs/ontwerpverslag/06-projecten-voor-na.jpg)

Daarna opnieuw nagekeken op 320, 390 en 1440 px: geen horizontale scrolbalk, geen klikzones onder 44 px en geen fouten in axe.
Met het toetsenbord: Tab naar een project, Enter opent het, de volgende Tab gaat naar "Bekijk de site". Esc sluit het
menu en zet de focus terug op de knop waarmee je het opende.

---

## Tools en modellen

- **Claude** (Anthropic), via Claude Code: richtingen 2, 3 en 4 bouwen, WebMCP-velden op het formulier (zodat AI-agents het kunnen gebruiken), teksten nakijken, toegankelijkheidscontrole, design tokens, contactformulier.
- **Cursor**, met Claude: richting 1.
- **Codex** (OpenAI): mockups voor richting 2.
- **Google Gemini**: de beelden bij de vroegere sectie Interesses (draaitafels, camera, auto). Niet meer op de site: vervangen door eigen foto's.
- **axe-core** en **Playwright**: automatische controle van contrast, klikzones en breedtes (320, 390 en 1440 px).
- **Web3Forms**: verstuurt het contactformulier.

Geen persoonsgegevens van testers in AI-tools. Alle foto's bovenaan de site zijn eigen werk (Zuid-Afrika, 2026).
