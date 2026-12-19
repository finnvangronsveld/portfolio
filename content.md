# content.md: inhoudsplan finnvangronsveld.be

Inhoudsplan voor de individuele opdracht UI/UX (Thomas More, 2026-2027). Alle zichtbare tekst staat in
`src/content/site.ts` (startpagina) en `src/content/projects.ts` (projectpagina's), telkens in het Nederlands en het Engels.

## Bezoeker en doel

**Wie:** iemand die beslist of hij met Finn wil samenwerken: een recruiter of stagebegeleider bij een IT-bedrijf
(stage maart 2027, eerste job na het afstuderen in 2027), of een kleine ondernemer die een website zoekt bij FlipForward.
Ze komen via LinkedIn, Finns cv, een mail of een link in een schoolopdracht, vaak op een gsm.

**Wat moet die kunnen:** binnen twee minuten weten wie Finn is, zien wat hij al gebouwd heeft, en hem contacteren.

**Hoofdtaak (voor de gebruikerstest):** "Zoek een project dat Finn zelf gebouwd heeft, bekijk het, en stuur hem daarna een mail."

## Sitemap en volgorde

```
/                     302 naar /nl/
/nl/  en  /en/        startpagina (one-pager, elke sectie een eigen doel)
  #top                Header
  #over               Over mij
  #projecten          Projecten          -> /nl/projecten/<id>/  (5 detailpagina's)
  #track              Trackrecord
  #interesses         Interesses
  #contact            Contactformulier
  footer              Mailadres, socials
/nl/projecten/<id>/   driverdash, flipforward, skolio, flavorchef, groundfield
/en/projects/<id>/    zelfde vijf in het Engels
```

**Waarom deze volgorde:** eerst wie (header, over mij), dan het bewijs (projecten), dan de weg ernaartoe (trackrecord),
dan de persoon achter het werk (interesses), en als laatste de actie (een bericht sturen). Projecten staan bewust vóór het
trackrecord: een recruiter wil eerst werk zien en pas daarna de tijdlijn.

## Per sectie

| Sectie | Doel | Voor wie vooral | Kernboodschap |
|---|---|---|---|
| Header (`#top`) | In één scherm tonen wie dit is en dat er meer onder zit | iedereen | Finn Vangronsveld, gedreven en nieuwsgierig; eigen foto's van reizen |
| Over mij (`#over`) | Kort voorstellen: studie, eigen zaak, wat hij daarbuiten doet | recruiter | Derdejaars Toegepaste Informatica, oprichter van FlipForward, projectleider in schoolprojecten |
| Projecten (`#projecten`) | Bewijs van wat hij kan, met link naar het echte werk | recruiter én klant | Vijf echte projecten, elk live te bekijken, met een eigen detailpagina |
| Projectpagina | Per project: waarom, hoe, wat zijn rol was | recruiter én klant | Wat het probleem was en wat Finn er zelf aan deed |
| Trackrecord (`#track`) | Tijdlijn van school, werk en persoonlijk, filterbaar | recruiter | Hij werkt al sinds 2023 voor klanten, naast school |
| Interesses (`#interesses`) | De persoon achter het werk | iedereen | Dj (ATLAZ Records), fotografie, auto's (chauffeur bij Get Driven) |
| Contact (`#contact`) | De hoofdtaak afronden: een bericht sturen zonder mailprogramma | recruiter én klant | Naam, e-mail, bericht; lege, laad-, fout- en bedanktstatus |
| Footer | Contact zonder drempel | iedereen | Mailadres groot, met kopieerknop; socials |
| 404 (elk onbekend adres) | Een foutmelding met een weg terug | iedereen die verdwaalt | De pagina bestaat niet; grote knop naar de startpagina en wegwijzers naar projecten, trackrecord, interesses en contact; NL, of EN als het adres met /en begint |

## Wat nog ontbreekt (en van wie)

| Wat | Van wie | Waar |
|---|---|---|
| Definitieve teksten: `site.ts` noemt alles nog "voorlopige proeftekst" tot na het interview | Finn (interview) | `src/content/site.ts` |
| Wie de banner bij "Over mij" fotografeerde (ATLAZ-shoot), voor de bronvermelding | Finn | `content.md` > Bronnen, footer |
| Bevestiging van de bezoeker en de hoofdtaak hierboven | Finn | dit bestand |
| Toestemming van Ground Field om hun site en logo te tonen (klantwerk) | Finn vraagt het aan de klant | projectpagina groundfield |
| Toestemming van de drie medeoprichters van Skolio | Finn | projectpagina skolio |
| Echte foto's bij interesses (nu gemaakt met Gemini), of zo laten met vermelding | Finn | `public/interests/` |

## Bronnen

- **Feiten over Finn:** de vorige versie van finnvangronsveld.be en Finn zelf (dec. 2026).
- **Projectteksten:** de projectsites zelf (driverdash.be, flipforward.be, skolio.be, flavorchef.finnvangronsveld.be,
  groundfield.flipforward.be), gelezen op 11/12/2026.
- **Foto's in de header:** eigen werk van Finn, Zuid-Afrika 2026 (album "ZUID AFRIKA FINN"). Geen herkenbare gezichten van anderen.
- **Banner "Over mij":** ATLAZ-fotoshoot (fotograaf nog aan te vullen).
- **Beelden bij interesses:** gegenereerd met Google Gemini op vraag van Finn (draaitafels, Sony a7 III, Porsche 911 Turbo S).
  Vermeld in de footer.
- **Schermbeelden van projecten:** zelf gemaakt van de live sites; DriverDash met demogegevens ("Sam").
- **Lettertype:** Archivo (SIL Open Font License), lokaal via Fontsource.
- **Logo:** Finns eigen huisstijl.
- **Contactformulier:** verstuurd via Web3Forms (web3forms.com) naar Finns Gmail; zonder JS werkt het als gewoon formulier.
