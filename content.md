# content.md: inhoudsplan finnvangronsveld.be

Inhoudsplan voor de individuele opdracht UI/UX (Thomas More, 2026-2027). Alle zichtbare tekst staat in
`src/content/site.ts` (startpagina) en `src/content/projects.ts` (projectpagina's), telkens in het Nederlands en het Engels.

## Bezoeker en doel

**Wie:** iemand die beslist of hij met Finn wil samenwerken: een recruiter of stagebegeleider bij een IT-bedrijf
(stage maart 2027, eerste job na het afstuderen in 2027), of een kleine ondernemer die een website zoekt bij FlipForward.
Ze komen via LinkedIn, Finns cv, een mail of een link in een schoolopdracht, vaak op een gsm.

**Wat moet die kunnen:** binnen twee minuten weten wie Finn is, zien wat hij al gebouwd heeft, en hem contacteren.

**Hoofdtaak (voor de gebruikerstest, zie `gebruikerstest.md`):** "Kies een project van Finn dat je leuk vindt en open de website ervan. Ga daarna terug en stuur hem via het contactformulier een vraag over dat project."

## Sitemap en volgorde

```
/                     302 naar /nl/
/nl/  en  /en/        startpagina (one-pager, elke sectie een eigen doel)
  #top                Header
  #over               Over mij
  #projecten          Projecten          -> /nl/projecten/<id>/  (5 detailpagina's)
  #track              Trackrecord
  #galerij            Galerij (foto's)
  #contact            Contactformulier
  footer              Mailadres, socials
/nl/projecten/<id>/   driverdash, flipforward, skolio, flavorchef, groundfield
/en/projects/<id>/    zelfde vijf in het Engels
```

**Waarom deze volgorde:** eerst wie (header, over mij), dan het bewijs (projecten), dan de weg ernaartoe (trackrecord),
dan de persoon achter het werk (galerij met eigen foto's), en als laatste de actie (een bericht sturen). Projecten staan bewust vóór het
trackrecord: een recruiter wil eerst werk zien en pas daarna de tijdlijn.

## Per sectie

| Sectie | Doel | Voor wie vooral | Kernboodschap |
|---|---|---|---|
| Header (`#top`) | In één scherm tonen wie dit is en dat er meer onder zit | iedereen | Finn Vangronsveld, gedreven en nieuwsgierig; eigen foto's van reizen |
| Over mij (`#over`) | Kort voorstellen: studie, eigen zaak, wat hij daarbuiten doet | recruiter | Derdejaars Toegepaste Informatica, oprichter van FlipForward, projectleider in schoolprojecten |
| Projecten (`#projecten`) | Bewijs van wat hij kan, met link naar het echte werk | recruiter én klant | Vijf echte projecten, elk live te bekijken, met een eigen detailpagina |
| Projectpagina | Per project: waarom, hoe, wat zijn rol was | recruiter én klant | Wat het probleem was en wat Finn er zelf aan deed |
| Trackrecord (`#track`) | Tijdlijn van school, werk en persoonlijk, filterbaar | recruiter | Hij werkt al sinds 2023 voor klanten, naast school |
| Galerij (`#galerij`) | De persoon achter het werk: wat hij ziet als hij reist en fotografeert | iedereen | 42 eigen foto's uit Zuid-Afrika (2026), in schuine kolommen die langzaam schuiven en stilvallen onder de cursor |
| Contact (`#contact`) | De hoofdtaak afronden: een bericht sturen zonder mailprogramma | recruiter én klant | Naam, e-mail, bericht; lege, laad-, fout- en bedanktstatus |
| Footer | Contact zonder drempel | iedereen | Mailadres groot, met kopieerknop; socials |
| 404 (elk onbekend adres) | Een foutmelding met een weg terug | iedereen die verdwaalt | De pagina bestaat niet; grote knop naar de startpagina en wegwijzers naar projecten, trackrecord, galerij en contact; NL, of EN als het adres met /en begint |

## Wat nog ontbreekt (en van wie)

Niets meer (28/12/2026). Wat eerder openstond is afgehandeld:

- De banner bij "Over mij" is Finns eigen foto (ATLAZ-shoot, genomen met een afstandsontspanner).
- Ground Field en de medeoprichters van Skolio gaven toestemming om hun site en logo te tonen.
- De gebruikerstest (`gebruikerstest.md`) is gedaan op 28/12/2026; resultaten en aanpassingen staan in het ontwerpverslag.

## Bronnen

- **Feiten over Finn:** de vorige versie van finnvangronsveld.be en Finn zelf (dec. 2026).
- **Projectteksten:** de projectsites zelf (driverdash.be, flipforward.be, skolio.be, flavorchef.finnvangronsveld.be,
  ground-field.be), gelezen op 11/12/2026 (Ground Field opnieuw op 28/12/2026).
- **Foto's in de header:** eigen werk van Finn, Zuid-Afrika 2026 (album "ZUID AFRIKA FINN"). Geen herkenbare gezichten van anderen.
- **Banner "Over mij":** eigen foto van Finn uit de ATLAZ-fotoshoot, zelf genomen met een afstandsontspanner.
- **Galerij:** 42 eigen foto's van Finn uit hetzelfde album: geen dubbels, de beste uit elke reeks, geen herkenbare gezichten.
  (De eerdere sectie Interesses met door Gemini gemaakte beelden is op 19/12/2026 vervangen door deze galerij.)
- **Toestemming klanten:** Ground Field en de medeoprichters van Skolio gaven toestemming om hun site en logo te tonen (dec. 2026).
- **Schermbeelden van projecten:** zelf gemaakt van de live sites; DriverDash met demogegevens ("Sam").
- **Lettertype:** Archivo (SIL Open Font License), lokaal via Fontsource.
- **Logo:** Finns eigen huisstijl.
- **Contactformulier:** verstuurd via Web3Forms (web3forms.com) naar Finns Gmail; zonder JS werkt het als gewoon formulier.
