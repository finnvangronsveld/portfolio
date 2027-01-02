# finnvangronsveld.be

Persoonlijke portfolio van Finn Vangronsveld, student Toegepaste Informatica aan Thomas More Geel.
Individuele opdracht UI/UX, academiejaar 2026-2027.

**Live:** https://finnvangronsveld.be (Nederlands en Engels)

## Voor de opdracht

| Wat | Bestand |
|---|---|
| Ontwerpverslag (4 vragen, richtingen, gebruikerstest, tools) | [ontwerpverslag.pdf](ontwerpverslag.pdf) of [ontwerpverslag.md](ontwerpverslag.md) |
| Inhoudsplan: bezoeker, sitemap, doel per sectie, bronnen | [content.md](content.md) |
| Werkafspraken voor mij en AI-tools | [AGENTS.md](AGENTS.md) |
| Draaiboek van de gebruikerstest | [gebruikerstest.md](gebruikerstest.md) |
| Design tokens (kleur, typografie, spacing) | [src/styles/tokens.css](src/styles/tokens.css) |
| Screenshots bij het verslag | [docs/ontwerpverslag/](docs/ontwerpverslag/) |

## Techniek

- [Astro](https://astro.build) met TypeScript, zonder UI-framework. Elke pagina is statische HTML per taal.
- Alle tekst staat in `src/content/`, alle stijl in `src/styles/`, het gedrag per sectie in `src/glass/`.
- Het contactformulier verstuurt via Web3Forms en werkt ook zonder JavaScript.
- Gehost op Railway: elke push naar `main` gaat live.

## Lokaal draaien

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # statische site in dist/
npm start        # serveert dist/ zoals live
```
