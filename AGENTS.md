# AGENTS.md: werkafspraken voor deze site

Voor mij en voor elke AI-tool die aan deze site werkt. De stand van het project, wat Finn al afkeurde en
hoe de effecten werken staan in `CLAUDE.md`; het inhoudsplan staat in `content.md`. Waarden staan in de code,
niet hier: kijk ze daar na.

## Inhoud en schrijfstijl
- Alle zichtbare tekst staat in `src/content/site.ts`, per taal (`nl`, `en`). Nooit tekst rechtstreeks in een component.
- NL en EN hebben exact dezelfde structuur (zelfde sleutels, zelfde aantal items): de taalknop (`src/glass/lang.ts`)
  vervangt enkel tekst en attributen in de bestaande DOM.
- Vlaams Nederlands, in de ik-vorm, kort. Geen verzonnen feiten, cijfers, klanten of reviews. Weet je iets niet,
  dan komt het in `content.md` onder "Wat nog ontbreekt", niet op de site.
- Knopteksten beginnen met een werkwoord ("Verstuur bericht", "Kies de foto van de header").
- Een foutmelding zegt wat er misging én wat de bezoeker nu kan doen ("Je bent offline. Probeer opnieuw zodra je
  verbinding hebt."). Na een fout blijft wat de bezoeker typte staan.
- Beelden of teksten die Finn niet zelf maakte (ook AI-beelden) krijgen een bron in `content.md` > Bronnen.

## Design system
- Tokens staan op één plek: `src/styles/tokens.css`. Buiten dat bestand komt geen kleurcode, lettertype, `px` of `rem`.
  Controle: `grep -nE '#[0-9a-fA-F]{3,8}\b|[0-9.]+px|[0-9.]+rem' src/styles/*.css | grep -v tokens.css`
  mag enkel de breekpunten in `@media` geven (60rem = tablet, 40rem = gsm, 27rem = smalle gsm; CSS laat daar geen variabelen toe).
- Namen zeggen waarvoor, niet hoe het eruitziet: `--color-accent`, niet `--lime`. Families:
  `--color-*`, `--font-*`, `--text-*` (tekstmaten), `--space-*` (vaste schaal), `--size-*` (maten van onderdelen),
  `--radius-*`, `--rule-*` (lijndiktes), `--shift-*` (kleine bewegingen), `--focus-*`, `--ease-*`, `--z-*`.
- Eerst een bestaand token gebruiken. Enkel een nieuw token als geen enkel past, en dan in het juiste blok van
  `tokens.css` met een naam uit de families hierboven.
- Eén lettertype (Archivo Variable): koppen breed en zwaar (`wdth` 125, 900, hoofdletters), tekst gewoon.
- Donkerblauw als basis, lime (`--color-accent`) enkel voor wat actief of klikbaar is. Rood (`--color-danger`) enkel voor fouten.

## Componenten
- Markup: `src/components/Page.astro` (één sectie per `<section>` met een `id`), schil in `src/layouts/Base.astro`.
- Stijl: `src/styles/site.css`, één blok per sectie met een kopregel in commentaar. Gedrag: één bestand per onderdeel
  in `src/glass/` (`contact.ts`, `projects.ts`, `reveal.ts`, ...), ingeladen onderaan `Base.astro`.
- Bestaande bouwstenen eerst: `.btn` (knop), `.field` + `.field__input` (formulierveld), `.lang` (taalknop),
  `.rise .l` (letters die opkomen), `.rv` (blok dat opkomt), `[data-switcher]` (lijst die een beeld wisselt).
- Elk interactief onderdeel heeft in CSS: `:hover`, `:focus-visible` (met `var(--focus-ring)`), `:active`,
  `:disabled` of `[aria-disabled]`, en een foutstatus als het invoer vraagt.
- Klikzones minstens `var(--size-target)` (44 px) hoog en breed. Een klein icoon krijgt een grotere knop rond zich.
- Semantische HTML: `<button>` voor acties, `<a>` voor naar ergens gaan, elk veld een `<label>`. Toestand via
  `aria-pressed`, `aria-expanded`, `aria-invalid`, nooit enkel via kleur.
- Animeer enkel `transform`, `opacity`, `filter`, `clip-path` en `mask`. Respecteer `prefers-reduced-motion`.
  Iets dat vanzelf beweegt en langer dan 5 s duurt, krijgt een pauzeknop (zoals `[data-pause]` bij de projecten).
- Zonder JavaScript staat alle inhoud er en werkt elke link. JS voegt enkel toe (`.js` op `<html>`).

## Een nieuwe sectie toevoegen
1. Tekst in `site.ts` (NL en EN), sectie in `Page.astro`, stijl in een eigen blok in `site.css`, enkel tokens.
2. Link in `menuLinks` (`Page.astro`) en, als de tekst wisselt bij de taalknop, het tekstblok in de `:is(...)`-lijst
   onderaan `site.css` (`.lang-out`).
3. Doel, bezoeker en kernboodschap in `content.md` > Sitemap.

## Nakijken voor een commit
- `npm run build` en de gebouwde site testen (`npx serve dist`), niet enkel `npm run dev`: de minifier verandert soms CSS.
- Breedtes 320, 360, 390 en 430 px en desktop; 200 % zoom (= 640 px breed) zonder horizontale schuifbalk.
- Alles met enkel Tab, Shift+Tab, Enter, Spatie en Esc. De eerste Tab toont "Naar de inhoud".
- Contrast tekst minstens 4,5:1 (axe-core of de devtools). Ook in Firefox/Zen kijken: daar werkt het glas anders.
