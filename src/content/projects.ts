// Detailpagina's van de projecten (/nl/projecten/<id>/ en /en/projects/<id>/).
// Volgorde en namen komen uit site.ts > projects; hier staat enkel de uitleg per project.
// Bron van de teksten: de projectsites zelf (driverdash.be, flipforward.be, skolio.be, flavorchef.finnvangronsveld.be,
// groundfield.flipforward.be), gelezen op 11/12/2026. Niets verzonnen: wat ontbreekt staat in de PR als open vraag.
import type { Lang } from './site';

export const projectPath = (lang: Lang, id: string) => (lang === 'nl' ? `/nl/projecten/${id}/` : `/en/projects/${id}/`);

type Detail = {
  lead: string;
  facts: [string, string][];
  sections: { h: string; p: string }[];
  points: string[];
  note?: string;
};

export const projectUi = {
  nl: { more: 'Meer over dit project', back: 'Alle projecten', next: 'Volgend project', points: 'Wat erin zit', facts: 'Kort', visit: 'Bekijk de site', shotAlt: (n: string) => `Schermbeeld van ${n}` },
  en: { more: 'More about this project', back: 'All projects', next: 'Next project', points: 'What\'s in it', facts: 'In short', visit: 'Visit the site', shotAlt: (n: string) => `Screenshot of ${n}` },
} as const;

export const projectDetails: Record<Lang, Record<string, Detail>> = {
  nl: {
    driverdash: {
      lead: 'Een webapp waarin chauffeurs een rit invoeren en meteen zien wat die opbrengt: uren, overuren, nachttoeslag en kilometervergoeding.',
      facts: [['Soort', 'Eigen project, webapp'], ['Rol', 'Idee, ontwerp en bouw'], ['Stand', 'Live, Android-app in test']],
      sections: [
        { h: 'Waarom', p: 'Sinds november 2025 rij ik als privéchauffeur voor Get Driven. DriverDash bouwde ik eerst voor mezelf, om mijn ritten bij te houden en mijn loonbrief na te rekenen. Intussen gebruiken ook andere chauffeurs het.' },
        { h: 'Hoe het werkt', p: 'Je geeft de datum, het begin- en einduur, de klant en de auto in; na een paar ritten vult hij klanten en auto\'s zelf aan. DriverDash rekent zoals de loonbrief: minimum drie uur, overuren boven negen uur per dag, nachttoeslag tussen 20 en 6 uur, kilometers en de solidariteitsbijdrage.' },
        { h: 'Wat je ziet', p: 'Een overzicht per maand, per klant en per auto, dus als je loonbrief niet klopt zie je meteen waar het scheelt. Op de startpagina reken je met schuifjes een proefrit uit, zonder account.' },
      ],
      points: ['Ritten invoeren met automatisch aanvullen', 'Loonberekening zoals op de loonbrief', 'Statistieken per maand, klant en auto', 'Te installeren als app op desktop en gsm', 'Android-app in test in de Play Store'],
      note: 'DriverDash is een onafhankelijk initiatief van FlipForward en is niet verbonden aan GET DRIVEN BV.',
    },
    flipforward: {
      lead: 'Mijn webbureau van één persoon: websites voor vakmannen en kmo\'s in de Kempen, gebouwd in twee tot zes weken en daarna onderhouden voor een vast bedrag per maand.',
      facts: [['Soort', 'Eigen zaak, webbureau'], ['Rol', 'Oprichter'], ['Waar', 'Retie, de Kempen']],
      sections: [
        { h: 'Het idee', p: 'Bij FlipForward spreek je altijd met wie je website bouwt. Ik ontwerp en bouw de site, zet ze online en pas ze daarna aan als er een nieuwe tekst, een extra pagina of een vraag komt.' },
        { h: 'Werkwijze', p: 'Het loopt in vier stappen: een kennismaking, een voorstel met een eerste ontwerp, de bouw, en dan live op het eigen domein, met hosting, updates, back-ups en beveiliging erbij. Er zijn drie pakketten, van een kleine site tot een meertalige B2B-site met een catalogus.' },
        { h: 'Werk', p: 'Op flipforward.be staan onder meer Bavago, een atelier voor hydraulica en machinaal werk in Herentals, en Ground Field, een bureau in SHEQ-management. Ook DriverDash is een project van FlipForward.' },
      ],
      points: ['Ontwerp, bouw en onderhoud door één persoon', 'Vaste prijs per maand, hosting inbegrepen', 'SEO en vindbaarheid in AI-zoekmachines', 'Meertalige sites en zelf teksten aanpassen'],
    },
    skolio: {
      lead: 'Eén schoolplatform voor ouders en schoolteams van Belgische kleuter- en lagere scholen: voor de schoolbrief, de volgende uitstap en dat formulier dat nog ingevuld moet worden.',
      facts: [['Soort', 'Startup, schoolplatform'], ['Rol', 'Medeoprichter, met drie klasgenoten'], ['Stand', 'In ontwikkeling']],
      sections: [
        { h: 'Het probleem', p: 'Ouders weten dat de school iets gestuurd heeft, maar niet meer of het in een mail, in de app of op een briefje in de boekentas stond. Leerkrachten moeten ontbrekende toestemmingen zelf achternagaan.' },
        { h: 'Wat we bouwen', p: 'Berichten, een kalender per kind, één account voor meerdere kinderen, formulieren zoals een ziekmelding of een toestemming, foto\'s van schoolmomenten en meldingen die je zelf kiest. Bij elke keuze stellen we dezelfde vraag: maakt dit het voor ouders en schoolteams makkelijker?' },
        { h: 'Waar we staan', p: 'We luisteren naar ouders en scholen en ontwerpen hoe het eenvoudiger kan. Daarna volgt een eerste versie, en willen we Skolio met een aantal pilootscholen in de praktijk testen.' },
      ],
      points: ['Voor ouders, leerkrachten en het secretariaat', 'Privacy als uitgangspunt', 'Site in het Nederlands, Frans en Engels', 'Lichte en donkere modus'],
    },
    flavorchef: {
      lead: 'Een kookassistent waaraan je alles over de keuken vraagt, in gewone taal. Gemaakt voor het vak Deep Learning / NLP aan Thomas More.',
      facts: [['Soort', 'Schoolproject, AI'], ['Waar', 'Thomas More, project T15'], ['Techniek', 'LangGraph, RAG, MCP']],
      sections: [
        { h: 'Hoe het werkt', p: 'Een router in LangGraph beslist bij elke vraag wat er moet gebeuren: opzoeken, een tool aanroepen of gewoon antwoorden. Recepten komen in stukjes uit een vectoropslag (RAG). Omrekeningen komen van een MCP-server, zodat het model ze nooit gokt.' },
        { h: 'Het bonnetje', p: 'Elk antwoord komt met een bonnetje: de bronnen, de tool calls, het aantal tokens en hoe lang het duurde. Zo zie je waar een antwoord vandaan komt.' },
      ],
      points: ['Chat met de keuken', 'Een voorraadkast (pantry)', 'Router, RAG en tools in één graaf', 'Bronnen en verbruik bij elk antwoord'],
    },
    groundfield: {
      lead: 'Een Engelstalige website voor Ground Field, een bureau in SHEQ-project- en interimmanagement uit Arendonk. Een van mijn eerste klanten bij FlipForward.',
      facts: [['Soort', 'Klant van FlipForward'], ['Rol', 'Website en logo'], ['Taal', 'Engels']],
      sections: [
        { h: 'De opdracht', p: 'Ground Field helpt organisaties met veiligheid, milieu en kwaliteit. De site toont de diensten, de sectoren en een track record met projecten in verschillende landen.' },
        { h: 'Wat erop staat', p: 'Een startpagina met cijfers en diensten, een pagina over het bureau, het volledige track record, een contactpagina en een aparte pagina voor de verhuur van een buscamper, met beschikbaarheid, instructies en documenten.' },
      ],
      points: ['Website en logo', 'Diensten, sectoren en track record', 'Verhuurpagina voor de buscamper'],
    },
  },
  en: {
    driverdash: {
      lead: 'A web app where chauffeurs enter a ride and immediately see what it pays: hours, overtime, night bonus and mileage allowance.',
      facts: [['Type', 'Own project, web app'], ['Role', 'Idea, design and build'], ['Status', 'Live, Android app in testing']],
      sections: [
        { h: 'Why', p: 'Since November 2025 I drive as a private chauffeur for Get Driven. I first built DriverDash for myself, to keep track of my rides and check my payslip. Other drivers use it now too.' },
        { h: 'How it works', p: 'You enter the date, start and end time, the client and the car; after a few rides it fills in clients and cars by itself. DriverDash calculates the way the payslip does: a three-hour minimum, overtime above nine hours a day, a night bonus between 8 pm and 6 am, mileage and the solidarity contribution.' },
        { h: 'What you see', p: 'An overview per month, per client and per car, so if your payslip is off you see right away where. On the home page you can work out a sample ride with sliders, without an account.' },
      ],
      points: ['Ride entry with autocomplete', 'Pay calculated like the payslip', 'Stats per month, client and car', 'Installable as an app on desktop and phone', 'Android app in testing on the Play Store'],
      note: 'DriverDash is an independent initiative of FlipForward and is not affiliated with GET DRIVEN BV.',
    },
    flipforward: {
      lead: 'My one-person web agency: websites for tradespeople and small businesses in the Kempen, built in two to six weeks and then maintained for a fixed monthly fee.',
      facts: [['Type', 'Own business, web agency'], ['Role', 'Founder'], ['Where', 'Retie, the Kempen']],
      sections: [
        { h: 'The idea', p: 'At FlipForward you always talk to the person who builds your website. I design and build the site, put it online and update it afterwards when there is a new text, an extra page or a question.' },
        { h: 'How it works', p: 'There are four steps: a first meeting, a proposal with a first design, the build, and then going live on the client\'s own domain, with hosting, updates, backups and security included. There are three packages, from a small site to a multilingual B2B site with a catalogue.' },
        { h: 'Work', p: 'flipforward.be shows, among others, Bavago, a hydraulics and machining workshop in Herentals, and Ground Field, a SHEQ management consultancy. DriverDash is a FlipForward project as well.' },
      ],
      points: ['Design, build and upkeep by one person', 'Fixed monthly price, hosting included', 'SEO and visibility in AI search engines', 'Multilingual sites and self-editable text'],
    },
    skolio: {
      lead: 'One school platform for parents and school teams at Belgian nursery and primary schools: for the school letter, the next field trip and that form that still needs filling in.',
      facts: [['Type', 'Startup, school platform'], ['Role', 'Co-founder, with three classmates'], ['Status', 'In development']],
      sections: [
        { h: 'The problem', p: 'Parents know the school sent something, but not whether it was in an email, in the app or on a note in the schoolbag. Teachers have to chase missing permission slips themselves.' },
        { h: 'What we\'re building', p: 'Messages, a calendar per child, one account for several children, forms such as a sick note or a permission slip, photos of school moments and notifications you choose yourself. Every choice gets the same question: does this make it easier for parents and school teams?' },
        { h: 'Where we are', p: 'We are listening to parents and schools and designing how it can be simpler. A first version comes next, and then we want to test Skolio in practice with a number of pilot schools.' },
      ],
      points: ['For parents, teachers and the school office', 'Privacy as a starting point', 'Site in Dutch, French and English', 'Light and dark mode'],
    },
    flavorchef: {
      lead: 'A cooking assistant you can ask anything about the kitchen, in plain language. Made for the Deep Learning / NLP course at Thomas More.',
      facts: [['Type', 'School project, AI'], ['Where', 'Thomas More, project T15'], ['Tech', 'LangGraph, RAG, MCP']],
      sections: [
        { h: 'How it works', p: 'A LangGraph router decides what each question needs: a lookup, a tool call or just a chat. Recipes come in chunks from a vector store (RAG). Conversions come from an MCP server, so the model never guesses them.' },
        { h: 'The receipt', p: 'Every answer comes with a receipt: the sources, the tool calls, the number of tokens and how long it took. That way you see where an answer comes from.' },
      ],
      points: ['Chat with the kitchen', 'A pantry page', 'Router, RAG and tools in one graph', 'Sources and usage with every answer'],
    },
    groundfield: {
      lead: 'An English-language website for Ground Field, a SHEQ project and interim management consultancy from Arendonk. One of my first FlipForward clients.',
      facts: [['Type', 'FlipForward client'], ['Role', 'Website and logo'], ['Language', 'English']],
      sections: [
        { h: 'The brief', p: 'Ground Field helps organisations with health and safety, environment and quality. The site shows the services, the industries and a track record with projects in several countries.' },
        { h: 'What\'s on it', p: 'A home page with figures and services, an about page, the full track record, a contact page and a separate page for renting out a camper van, with availability, instructions and documents.' },
      ],
      points: ['Website and logo', 'Services, industries and track record', 'Rental page for the camper van'],
    },
  },
};
