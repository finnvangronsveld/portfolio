# AGENTS.md: werkafspraken

Voor Finn en elke AI-tool die aan deze site werkt. Achtergrond en geschiedenis staan in `CLAUDE.md`, het inhoudsplan in `content.md`.

## Waar alles staat
- Design system: `src/styles/tokens.css`. Kleuren, fonts, maten, afstanden, radii, schaduwen en lijndiktes staan enkel daar.
- Tekst: `src/content/site.ts` (startpagina) en `src/content/projects.ts` (projectpagina's), per taal `nl` en `en`.
- Opmaak: `src/styles/site.css` (startpagina), `src/styles/project.css` (projectpagina's), `src/styles/base.css` (reset).
- Gedrag: `src/glass/*.ts`, één bestand per sectie.

## Design system
- Geen `#`, `px`, `rem`, `oklch()` of fontnaam buiten `tokens.css`. Controle: `grep -nE '#[0-9a-f]{3}|[0-9.]+(px|rem)' src/styles/site.css src/styles/project.css src/styles/base.css` geeft enkel `@media`-regels.
- Nieuwe waarde nodig? Eerst een bestaand token zoeken; anders een token toevoegen met een naam die zegt waarvoor het dient (`--size-touch`, niet `--44`).
- Breekpunten: `60rem` (tablet) en `40rem` (gsm), plus `30rem` voor de smalste gsm. In `@media` mag dat letterlijk staan.

## Componenten
- Een actie is een `<button>`, een link naar een andere plek een `<a href>`. Nooit een klikbare `<div>`.
- Elke klikzone is minstens `var(--size-touch)` (44 px) hoog en breed.
- Elk interactief element heeft een zichtbare `:focus-visible` met `var(--stroke-focus)` in `var(--color-focus)`, en werkt met Tab, Enter en Esc.
- Elke component heeft hover, focus, disabled en fout uitgewerkt waar die kunnen voorkomen. Een formulier of iets dat laadt heeft ook een lege, laad- en foutstatus.
- Acties zijn altijd zichtbaar, niet enkel bij hover.
- Alles staat er ook zonder JavaScript; JS voegt enkel beweging en extra's toe (klasse `js` op `<html>`).
- Animeer enkel `transform`, `opacity`, `filter`, `clip-path` en `mask`. Respecteer `prefers-reduced-motion`.

## Tekst
- Vlaams Nederlands en Engels, altijd allebei, met dezelfde opbouw (`lang.ts` wisselt zonder herladen).
- Knopteksten beginnen met een werkwoord ("Kopieer", "Bekijk de site").
- Geen verzonnen feiten, cijfers, klanten of quotes. Ontbreekt iets: zet het in `content.md` > "Wat nog ontbreekt".
- Geen slogans en geen AI-woorden ("naadloos", "innovatief", "passie voor").
- Elke afbeelding heeft een `alt` die zegt wat erop staat, of `alt=""` als ze enkel sfeer is. Gegenereerde beelden worden vermeld in de footer en in `content.md` > Bronnen.

## Nakijken voor je klaar bent
- `npm run build` slaagt, en je kijkt de gebouwde site na (`npx serve dist`), niet enkel `npm run dev`.
- Op 320, 390 en 1440 px breed: niets valt van het scherm, geen horizontale scrolbalk.
- Contrast van tekst minstens 4,5:1 op `--color-paper`.
- Elke push naar `main` gaat meteen live op finnvangronsveld.be (Railway).
