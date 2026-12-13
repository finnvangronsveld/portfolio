// Tekst van het cv (/nl/cv/ en /en/cv/), per taal. NL en EN hebben exact dezelfde structuur (taalknop, src/glass/lang.ts).
// Enkel feiten die al op finnvangronsveld.be of elders op deze site staan. Wat nog ontbreekt (telefoon, talen,
// rijbewijs, vakken, data per project) staat in content.md > "Wat nog ontbreekt", niet hier.
import type { Lang } from './site';

export const cvPath = (lang: Lang) => `/${lang}/cv/`;
export const cvPdf = (lang: Lang) => `/cv/finn-vangronsveld-cv-${lang}.pdf`;

type Entry = { role: string; org: string; href?: string; when: string; where?: string; text: string; planned?: boolean };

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
      contact: 'Contact', skills: 'Vaardigheden', interests: 'Interesses', travel: 'Reizen', planned: 'gepland', now: 'Nu',
      mail: 'E-mail', web: 'Website', place: 'Woonplaats',
    },
    profile: 'Derdejaarsstudent Toegepaste Informatica aan Thomas More in Geel en oprichter van FlipForward, een webbureau van één persoon. In schoolprojecten ben ik meestal de projectleider: degene die tussen de klant en de code staat. Daarnaast rij ik als privéchauffeur, draai ik als dj en gaat mijn camera mee op elke reis.',
    experience: [
      { role: 'Stagiair', org: 'VanRoey', when: 'mrt 2027', where: 'Turnhout', text: 'Stage als afsluiter van mijn opleiding.', planned: true },
      { role: 'Oprichter', org: 'FlipForward', href: 'https://flipforward.be', when: 'feb 2023 – nu', where: 'Retie', text: 'Mijn webbureau van één persoon: websites voor vakmannen en kmo\'s in de Kempen. Ik ontwerp, bouw, zet online en onderhoud. Sinds oktober 2026 onderdeel van mijn eenmanszaak.' },
      { role: 'Eigenaar en dj', org: 'ATLAZ Records', when: 'feb 2026 – nu', text: 'Mijn eenmanszaak. Ik draai hardstyle sinds september 2023; boekingen lopen nu via ATLAZ Records.' },
      { role: 'Privéchauffeur', org: 'Get Driven', when: 'nov 2025 – nu', text: 'Chauffeur als studentenjob. Bracht me op het idee voor DriverDash.' },
    ] as Entry[],
    education: [
      { role: 'Bachelor Toegepaste Informatica', org: 'Thomas More', when: '2024 – 2027', where: 'Geel', text: 'Nu in het derde jaar, afstuderen in 2027.' },
      { role: 'ASO STEM', org: 'Sint-Claracollege', when: '2017 – 2024', where: 'Arendonk', text: '' },
    ] as Entry[],
    projects: [
      { role: 'DriverDash', org: 'driverdash.be', href: 'https://driverdash.be', when: 'Eigen project', text: 'Loontracker voor chauffeurs: ritten invoeren en zien wat ze opbrengen. Eerst voor mezelf, nu ook gebruikt door andere chauffeurs.' },
      { role: 'Skolio', org: 'skolio.be', href: 'https://skolio.be', when: 'Medeoprichter', text: 'Schoolplatform voor ouders en schoolteams, met drie klasgenoten. In ontwikkeling.' },
      { role: 'FlavorChef', org: 'flavorchef.finnvangronsveld.be', href: 'https://flavorchef.finnvangronsveld.be', when: 'Schoolproject', text: 'Kookassistent met LangGraph, RAG en een MCP-server, voor Deep Learning / NLP.' },
    ] as Entry[],
    volunteer: [
      { role: 'Leider', org: 'Scouts', when: '15 jaar lid, 4 als leider', text: 'Van kindsbeen af bij de scouts, nu in mijn vierde jaar als leider. In 2023 naar de Wereldjamboree in Zuid-Korea.' },
    ] as Entry[],
    skills: ['Java', 'C#', '.NET', 'PHP', 'Python', 'React', 'SQL'],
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
      contact: 'Contact', skills: 'Skills', interests: 'Interests', travel: 'Travel', planned: 'planned', now: 'Now',
      mail: 'Email', web: 'Website', place: 'Based in',
    },
    profile: 'Third-year Applied Computer Science student at Thomas More in Geel and founder of FlipForward, a one-person web agency. In school projects I usually end up as the project manager: the one standing between the client and the code. On the side I work as a private chauffeur, play as a DJ, and take my camera on every trip.',
    experience: [
      { role: 'Intern', org: 'VanRoey', when: 'Mar 2027', where: 'Turnhout', text: 'Internship to round off my degree.', planned: true },
      { role: 'Founder', org: 'FlipForward', href: 'https://flipforward.be', when: 'Feb 2023 – now', where: 'Retie', text: 'My one-person web agency: websites for craftsmen and small businesses in the Kempen region. I design, build, launch and maintain. Part of my sole proprietorship since October 2026.' },
      { role: 'Owner and DJ', org: 'ATLAZ Records', when: 'Feb 2026 – now', text: 'My sole proprietorship. I have played hardstyle since September 2023; bookings now run through ATLAZ Records.' },
      { role: 'Private chauffeur', org: 'Get Driven', when: 'Nov 2025 – now', text: 'Chauffeur as a student job. It gave me the idea for DriverDash.' },
    ] as Entry[],
    education: [
      { role: 'Bachelor in Applied Computer Science', org: 'Thomas More', when: '2024 – 2027', where: 'Geel', text: 'Currently in the third year, graduating in 2027.' },
      { role: 'Secondary school, STEM', org: 'Sint-Clara College', when: '2017 – 2024', where: 'Arendonk', text: '' },
    ] as Entry[],
    projects: [
      { role: 'DriverDash', org: 'driverdash.be', href: 'https://driverdash.be', when: 'Own project', text: 'A pay tracker for chauffeurs: log your rides and see what they earn. Built for myself, now used by other drivers too.' },
      { role: 'Skolio', org: 'skolio.be', href: 'https://skolio.be', when: 'Co-founder', text: 'A school platform for parents and school teams, with three classmates. Work in progress.' },
      { role: 'FlavorChef', org: 'flavorchef.finnvangronsveld.be', href: 'https://flavorchef.finnvangronsveld.be', when: 'School project', text: 'A cooking assistant built with LangGraph, RAG and an MCP server, for Deep Learning / NLP.' },
    ] as Entry[],
    volunteer: [
      { role: 'Leader', org: 'Scouts', when: '15 years, 4 as a leader', text: 'A scout since childhood, now in my fourth year as a leader. Went to the World Scout Jamboree in South Korea in 2023.' },
    ] as Entry[],
    skills: ['Java', 'C#', '.NET', 'PHP', 'Python', 'React', 'SQL'],
    interests: ['DJ, hardstyle', 'Photography, Sony a7 III', 'Cars'],
    travel: ['Morocco 2023', 'South Korea 2023', 'Bali and Java 2024', 'South Africa 2026'],
  },
} as const;
