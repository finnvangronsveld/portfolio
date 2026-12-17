// Tekst van het cv (/nl/cv/ en /en/cv/), per taal. NL en EN hebben exact dezelfde structuur (taalknop, src/glass/lang.ts).
// Enkel feiten die al op finnvangronsveld.be of elders op deze site staan. Wat nog ontbreekt (telefoon, talen,
// rijbewijs, vakken, data per project) staat in content.md > "Wat nog ontbreekt", niet hier.
// Opbouw volgens Communication Skills 3 (week 8b): opleiding bovenaan, omgekeerd chronologisch, actiewerkwoorden,
// harde en zachte vaardigheden apart (zonder percentages), werk / studentenjob / stage benoemd.
import type { Lang } from './site';

export const cvPath = (lang: Lang) => `/${lang}/cv/`;
export const cvPdf = (lang: Lang) => `/cv/finn-vangronsveld-cv-${lang}.pdf`;

// kind: soort regel (stage, eigen zaak, studentenjob), zodat werk, studentenjobs en stages uit elkaar te houden zijn.
type Entry = { role: string; org: string; href?: string; when: string; where?: string; text: string; kind?: string; planned?: boolean };

export const cv = {
  nl: {
    title: 'Cv · Finn Vangronsveld',
    description: 'Het cv van Finn Vangronsveld: student Toegepaste Informatica aan Thomas More Geel en oprichter van FlipForward.',
    bannerAlt: 'Giraf als silhouet tegen een avondlucht, met de naam Finn Vangronsveld erachter',
    avatarAlt: 'Finn Vangronsveld',
    headline: 'Student Toegepaste Informatica · oprichter van FlipForward',
    location: 'Retie, België',
    now: [
      { label: 'Thomas More Geel', note: 'Toegepaste Informatica, 3e jaar' },
      { label: 'FlipForward', note: 'Oprichter' },
    ],
    actions: { pdf: 'Download mijn cv (pdf)', mail: 'Mail me', site: 'Bekijk mijn portfolio' },
    back: 'Naar mijn portfolio',
    labels: {
      profile: 'Profiel', experience: 'Ervaring', education: 'Opleiding', projects: 'Projecten', volunteer: 'Vrijwilligerswerk',
      contact: 'Contact', skills: 'Technische vaardigheden', soft: 'Zachte vaardigheden', interests: 'Interesses', travel: 'Reizen', planned: 'gepland', now: 'Nu',
      mail: 'E-mail', web: 'Website', place: 'Woonplaats',
    },
    profile: 'Derdejaarsstudent Toegepaste Informatica aan Thomas More Geel. Ik bouw websites en webapps van idee tot live: voor klanten met mijn webbureau FlipForward, en met DriverDash voor chauffeurs. In groepsprojecten neem ik de projectleiding op, als schakel tussen de klant en de code. Vanaf maart 2027 loop ik stage bij VanRoey in Turnhout; in 2027 studeer ik af.',
    experience: [
      { role: 'Stagiair', org: 'VanRoey', when: 'mrt 2027', where: 'Turnhout', kind: 'Stage', text: 'Stage als afsluiter van mijn bachelor.', planned: true },
      { role: 'Oprichter en dj', org: 'ATLAZ Records', when: 'feb 2026 – nu', kind: 'Eigen zaak', text: 'Richtte mijn eenmanszaak op. Draai hardstyle als dj sinds september 2023; boekingen lopen via ATLAZ Records. Sinds oktober 2026 valt ook FlipForward eronder.' },
      { role: 'Privéchauffeur', org: 'Get Driven', when: 'nov 2025 – nu', kind: 'Studentenjob', text: 'Rij klanten als privéchauffeur. Bouwde DriverDash om mijn ritten en loon zelf na te rekenen.' },
      { role: 'Oprichter', org: 'FlipForward', href: 'https://flipforward.be', when: 'feb 2023 – nu', where: 'Retie', kind: 'Eigen zaak', text: 'Ontwerp, bouw en onderhoud websites voor vakmannen en kmo\'s in de Kempen, van eerste gesprek tot hosting. Lever een site op in twee tot zes weken. Klanten onder meer Bavago en Ground Field.' },
    ] as Entry[],
    education: [
      { role: 'Bachelor Toegepaste Informatica', org: 'Thomas More', when: '2024 – 2027', where: 'Geel', text: 'Derde jaar, afstuderen in 2027. Projectleider in de groepsprojecten.' },
      { role: 'ASO STEM', org: 'Sint-Claracollege', when: '2017 – 2024', where: 'Arendonk', text: '' },
    ] as Entry[],
    projects: [
      { role: 'DriverDash', org: 'driverdash.be', href: 'https://driverdash.be', when: 'Eigen project', text: 'Bedacht, ontwierp en bouwde een webapp die ritten omrekent naar loon: overuren, nachttoeslag en kilometers. Live en gebruikt door andere chauffeurs; Android-app in test in de Play Store.' },
      { role: 'Skolio', org: 'skolio.be', href: 'https://skolio.be', when: 'Medeoprichter', text: 'Ontwikkel met drie klasgenoten een schoolplatform voor ouders en schoolteams. In ontwikkeling.' },
      { role: 'FlavorChef', org: 'flavorchef.finnvangronsveld.be', href: 'https://flavorchef.finnvangronsveld.be', when: 'Schoolproject', text: 'Bouwde een kookassistent met LangGraph, RAG en een MCP-server, voor Deep Learning / NLP.' },
    ] as Entry[],
    volunteer: [
      { role: 'Leider', org: 'Scouts', when: '15 jaar lid, 4 als leider', text: 'Begeleid als leider de activiteiten van de scouts, nu in mijn vierde jaar, na elf jaar als lid. Nam in 2023 deel aan de Wereldjamboree in Zuid-Korea.' },
    ] as Entry[],
    skills: ['Java', 'C#', '.NET', 'PHP', 'Python', 'React', 'SQL', 'LangGraph', 'RAG'],
    soft: [
      { name: 'Projectleiding', proof: 'in elk groepsproject' },
      { name: 'Leidinggeven', proof: '4 jaar scoutsleider' },
      { name: 'Klantcontact', proof: 'eigen klanten bij FlipForward' },
    ],
    interests: ['Dj, hardstyle', 'Fotografie, Sony a7 III', 'Auto\'s'],
    travel: ['Marokko 2023', 'Zuid-Korea 2023', 'Bali en Java 2024', 'Zuid-Afrika 2026'],
  },
  en: {
    title: 'CV · Finn Vangronsveld',
    description: 'The CV of Finn Vangronsveld: Applied Computer Science student at Thomas More Geel and founder of FlipForward.',
    bannerAlt: 'Giraffe silhouetted against an evening sky, with the name Finn Vangronsveld behind it',
    avatarAlt: 'Finn Vangronsveld',
    headline: 'Applied Computer Science student · founder of FlipForward',
    location: 'Retie, Belgium',
    now: [
      { label: 'Thomas More Geel', note: 'Applied Computer Science, 3rd year' },
      { label: 'FlipForward', note: 'Founder' },
    ],
    actions: { pdf: 'Download my CV (PDF)', mail: 'Email me', site: 'View my portfolio' },
    back: 'Back to my portfolio',
    labels: {
      profile: 'Profile', experience: 'Experience', education: 'Education', projects: 'Projects', volunteer: 'Volunteering',
      contact: 'Contact', skills: 'Technical skills', soft: 'Soft skills', interests: 'Interests', travel: 'Travel', planned: 'planned', now: 'Now',
      mail: 'Email', web: 'Website', place: 'Based in',
    },
    profile: 'Third-year Applied Computer Science student at Thomas More Geel. I build websites and web apps from idea to launch: for clients with my web agency FlipForward, and with DriverDash for chauffeurs. In group projects I take on the project lead, as the link between the client and the code. From March 2027 I intern at VanRoey in Turnhout; I graduate in 2027.',
    experience: [
      { role: 'Intern', org: 'VanRoey', when: 'Mar 2027', where: 'Turnhout', kind: 'Internship', text: 'Internship to round off my bachelor\'s degree.', planned: true },
      { role: 'Founder and DJ', org: 'ATLAZ Records', when: 'Feb 2026 – now', kind: 'Own business', text: 'Founded my sole proprietorship. Play hardstyle as a DJ since September 2023; bookings run through ATLAZ Records. FlipForward has been part of it since October 2026.' },
      { role: 'Private chauffeur', org: 'Get Driven', when: 'Nov 2025 – now', kind: 'Student job', text: 'Drive clients as a private chauffeur. Built DriverDash to check my own rides and pay.' },
      { role: 'Founder', org: 'FlipForward', href: 'https://flipforward.be', when: 'Feb 2023 – now', where: 'Retie', kind: 'Own business', text: 'Design, build and maintain websites for tradespeople and small businesses in the Kempen, from first meeting to hosting. Deliver a site in two to six weeks. Clients include Bavago and Ground Field.' },
    ] as Entry[],
    education: [
      { role: 'Bachelor in Applied Computer Science', org: 'Thomas More', when: '2024 – 2027', where: 'Geel', text: 'Third year, graduating in 2027. Project lead in the group projects.' },
      { role: 'Secondary school, STEM', org: 'Sint-Clara College', when: '2017 – 2024', where: 'Arendonk', text: '' },
    ] as Entry[],
    projects: [
      { role: 'DriverDash', org: 'driverdash.be', href: 'https://driverdash.be', when: 'Own project', text: 'Conceived, designed and built a web app that turns rides into pay: overtime, night premium and mileage. Live and used by other drivers; Android app in testing on the Play Store.' },
      { role: 'Skolio', org: 'skolio.be', href: 'https://skolio.be', when: 'Co-founder', text: 'Developing a school platform for parents and school teams with three classmates. Work in progress.' },
      { role: 'FlavorChef', org: 'flavorchef.finnvangronsveld.be', href: 'https://flavorchef.finnvangronsveld.be', when: 'School project', text: 'Built a cooking assistant with LangGraph, RAG and an MCP server, for Deep Learning / NLP.' },
    ] as Entry[],
    volunteer: [
      { role: 'Leader', org: 'Scouts', when: '15 years, 4 as a leader', text: 'Lead scout activities, now in my fourth year as a leader after eleven years as a member. Took part in the 2023 World Scout Jamboree in South Korea.' },
    ] as Entry[],
    skills: ['Java', 'C#', '.NET', 'PHP', 'Python', 'React', 'SQL', 'LangGraph', 'RAG'],
    soft: [
      { name: 'Project lead', proof: 'in every group project' },
      { name: 'Leadership', proof: '4 years as a scout leader' },
      { name: 'Client contact', proof: 'own clients at FlipForward' },
    ],
    interests: ['DJ, hardstyle', 'Photography, Sony a7 III', 'Cars'],
    travel: ['Morocco 2023', 'South Korea 2023', 'Bali and Java 2024', 'South Africa 2026'],
  },
} as const;
