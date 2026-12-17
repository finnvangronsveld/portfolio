# Toegankelijkheid

Hoe de site voldoet aan de eis "Toegankelijk" van de opdracht: contrast van minstens 4,5:1, een zichtbare focus,
klikzones van minstens 44 px, alles met enkel het toetsenbord, en semantische HTML. Per regel: wat ik deed, waar het
in de code staat en hoe ik het nakeek. Screenshots staan in `docs/verslag/img/`.

## Toetsenbord
| Wat | Waarom | Waar |
|---|---|---|
| **"Naar de inhoud"** is de eerste Tab en springt naar `<main id="inhoud">`. Je ziet de link enkel als hij focus heeft. | De pijl in de header komt pas na het logo, de taalknop en de vier socials (zeven keer Tab) en is op gsm verborgen. Wie geen muis gebruikt, moet de header kunnen overslaan. | `.skip` in `src/layouts/Base.astro` en `site.css` |
| Het menu opent en sluit met Enter/Spatie op de hamburger, en sluit met Esc. | Geen val: je raakt altijd terug uit het menu. | `src/glass/nav.ts` |
| Fotokiezer, projecten, interesses en filter zijn `<button>`s, met `aria-pressed` voor wat actief is. | Een knop werkt vanzelf met Enter en Spatie, en een schermlezer leest of hij aan staat. | `Page.astro` |
| Na een fout in het formulier gaat de focus naar het eerste foute veld. Na het versturen gaat hij naar de melding. | Zo hoeft niemand te zoeken wat er misging of of het gelukt is. | `src/glass/contact.ts` |
| Verborgen inhoud (de niet-actieve projectteksten) is `inert`. | Tab springt niet naar links die je niet ziet. | `src/glass/projects.ts` |

## Zichtbare focus
- Eén focusring voor de hele site: `--focus-ring` (lime, 2 px) in `tokens.css`, via `:focus-visible`. Met de muis zie
  je hem dus niet, met het toetsenbord altijd.
- Elk interactief onderdeel (knop, link, veld, chip, pauzeknop) gebruikt dat token. Geen enkele `outline: none` zonder vervanging.

## Klikzones van minstens 44 px
- Token `--size-target` (44 px) in `tokens.css`, gebruikt voor socials, pijl, fotokiezer, hamburger, filterknoppen,
  pauzeknop, menulinks, links bij de projecten, velden en de verstuurknop.
- Op een smalle gsm (onder 27rem, ongeveer 430 px) passen de iconen en de fotokiezer met 44 px niet naast elkaar.
  Daarom staan ze daar elk op een eigen rij in plaats van kleiner te worden.

## Contrast
- Tekst haalt minstens 4,5:1 op het donkerblauw (`--color-paper`). Nagekeken met axe-core.
- **Aangepast:** de niet-actieve projectnamen stonden op 38 % dekking (3,3:1). Nu 55 %, boven 4,5:1.
- Foutmeldingen zijn rood (`--color-danger`) én beginnen met een "!" en staan bij het veld. Kleur is nooit de enige aanwijzing.
- Randen van invoervelden (`--color-field-line`) halen 3:1, zodat je ziet waar je kan typen.
- **Bewuste uitzondering:** bij het filter van het trackrecord dimmen de regels die niet passen. Dat is de bedoeling van
  het filter. Een schermlezer hoort hoeveel regels er uitgelicht zijn ("3 van 13 regels uitgelicht").

## Beweging
- `prefers-reduced-motion`: geen intro, geen parallax en geen opkomende letters. Overgangen zijn dan meteen klaar.
- De projecten en interesses lopen vanzelf door. Daarom zijn er een **pauzeknop** (WCAG 2.2.2: bewegende inhoud moet je
  kunnen stoppen) en een pauze bij hover of focus op de lijst.
- Er wordt enkel `transform`, `opacity`, `filter`, `clip-path` en `mask` geanimeerd, nooit iets dat de layout doet verspringen.

## Semantische HTML
- Eén `<h1>` (de naam), daarna een `<h2>` per sectie. `<header>`, `<nav>`, `<main>`, `<section>` en `<footer>`.
- Woorden die letter per letter opkomen, staan als geheel in een `aria-label`. De losse letters zijn `aria-hidden`, zodat
  een schermlezer "Projecten" leest en niet "P r o j e c t e n".
- Elk veld heeft een `<label>`. Hints en fouten hangen eraan via `aria-describedby`, en een fout veld krijgt `aria-invalid`.
  Meldingen staan in een `role="status"`, zodat een schermlezer ze voorleest.
- Decoratieve beelden (de laptop, de uitsneden, het woord achter de interesses) hebben `alt=""` of `aria-hidden`.
  Foto's met inhoud hebben een beschrijving (bv. de banner bij "Over mij").
- `lang="nl"` of `lang="en"` op de pagina, en `lang` op de taalknop zelf, zodat "English" juist uitgesproken wordt.

## Zonder JavaScript
Alle inhoud staat in de HTML die de server stuurt (statische Astro-build). Zonder JS staat alles er, werken de links
in het menu (`<noscript>`) en verstuurt het formulier zichzelf via `action`.

## Hoe ik het nakeek
| Controle | Resultaat |
|---|---|
| axe-core (WCAG 2.0/2.1/2.2 A en AA) op `/nl/`, `/en/` en een projectpagina, op 1280 en 320 px | Geen fouten, ook niet op de projectpagina's. |
| Breedte 320 px en 200 % zoom (640 px) | Geen horizontale schuifbalk. |
| Enkel toetsenbord: Tab, Shift+Tab, Enter, Spatie, Esc | Elke knop en link bereikbaar, in een logische volgorde. |
| Formulier: leeg, fout, bezig, verstuurd, mislukt | Zie de screenshots `*-contact-*` in `docs/verslag/img/`. |
| **[aanvullen]** Schermlezer (VoiceOver of NVDA) | Nog door Finn te doen: een paar secties laten voorlezen. |
