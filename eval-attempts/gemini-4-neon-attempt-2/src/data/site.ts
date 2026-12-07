export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface Course {
  id: string;
  badge: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stats: string;
  ctaLabel: string;
  href: string;
  featured?: boolean;
  accent: 'ai' | 'brand' | 'typescript';
  techStack: string[];
}

export interface Founder {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  highlights: string[];
  linkedin: string;
  specialties: string[];
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  name: 'Przeprogramowani',
  domain: 'przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Polska platforma edukacyjna dla ambitnych programistów. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty Opanuj.AI i Przeprogramowani oraz kanał YouTube.',
  email: 'kontakt@przeprogramowani.pl',
  socials: {
    youtube: 'https://www.youtube.com/c/przeprogramowani',
    spotifyMain: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    spotifyAi: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
    applePodcasts: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
    substack: 'https://przeprogramowani.substack.com',
    facebook: 'https://www.facebook.com/przeprogramowani',
    instagram: 'https://www.instagram.com/przeprogramowani',
    github: 'https://github.com/przeprogramowani',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Start', href: '/' },
  { label: 'O nas', href: '/o-nas' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
];

export const HERO_10XDEVS = {
  eyebrow: 'Program kohortowy · Edycja 5.0 (Wiosna 2027)',
  title: '10xDevs — AI-Native Software Engineering',
  lead: 'Nowe oblicze programowania z wykorzystaniem Generatywnego AI. Opanuj techniki, Core Skills Chain i pracę z agentami AI w całym cyklu wytwarzania oprogramowania — od analizy po produkcję.',
  primaryCta: {
    label: 'Zapisz się na listę oczekujących',
    href: 'https://10xdevs.pl',
  },
  secondaryCta: {
    label: 'Poznaj wszystkie kursy',
    href: '#kursy',
  },
  foundationsNote: 'Chcesz zacząć od razu? Sprawdź darmowe wprowadzenie 10xFoundations.',
  foundationsHref: 'https://opanuj.ai',
  metrics: [
    { value: '7+ lat', label: 'na rynku edukacji IT' },
    { value: '400+', label: 'absolwentów Opanuj Frontend' },
    { value: '10x Workflow', label: 'Claude Code · Cursor · Codex' },
  ],
};

export const COURSES: Course[] = [
  {
    id: '10xdevs',
    badge: 'Flagowy program AI',
    category: 'AI-Native Engineering',
    title: '10xDevs',
    subtitle: 'Programuj z agentami AI na poziomie produkcyjnym',
    description:
      'Zaawansowany program kohortowy stworzony wspólnie z zespołem BRAVE (wydawcy AI_devs). Zamiast powierzchownego „vibe codingu” budujesz powtarzalny proces inżynierski: od planowania i artefaktów po zespołowy workflow z agentami.',
    highlights: [
      'Core Skills Chain: research, planowanie, implementacja i code review z AI',
      'Praca z kodem legacy i nowymi projektami w Cursor, Claude Code i Codex',
      'AI-Native Teamwork, 10xCLI oraz współdzielone reguły i kontekst zespołu',
      'Realny projekt końcowy + sesje live Q&A i wsparcie społeczności',
    ],
    stats: 'Kolejna edycja 5.0 · Wiosna 2027',
    ctaLabel: 'Dołącz do 10xDevs',
    href: 'https://10xdevs.pl',
    featured: true,
    accent: 'ai',
    techStack: ['Claude Code', 'Cursor', 'Codex', '10xCLI', 'AI-Native SDLC'],
  },
  {
    id: 'opanuj-frontend',
    badge: '400+ absolwentów',
    category: 'Frontend',
    title: 'Opanuj Frontend: AI Edition',
    subtitle: 'Zostań kompletnym frontend developerem',
    description:
      'Kompleksowy program wykraczający daleko poza znajomość jednego frameworka. 5 obszernych modułów poświęconych nowoczesnej architekturze aplikacji webowych, testowaniu, automatyzacji CI/CD, Open Source i Generative AI.',
    highlights: [
      'Architektura skalowalnych aplikacji frontendowych niezależna od frameworka',
      'Strategie testowania (unit, integracyjne, E2E) oraz procesy CI/CD',
      'Pragmatyczne lekcje dopasowane do pracy na etacie i realnych projektów',
      'Praktyczne wykorzystanie Generative AI w codziennej pracy frontendowca',
    ],
    stats: '5 obszernych modułów · Edycja AI',
    ctaLabel: 'Sprawdź Opanuj Frontend',
    href: 'https://opanujfrontend.pl',
    accent: 'brand',
    techStack: ['Architektura', 'Testowanie', 'CI/CD', 'Open Source', 'Gen AI'],
  },
  {
    id: 'opanuj-typescript',
    badge: 'TypeScript 5 + React 19',
    category: 'Produkcyjny kod',
    title: 'Opanuj TypeScript',
    subtitle: 'Buduj niezawodne aplikacje z TS 5 i React 19',
    description:
      'Szkolenie stworzone w odpowiedzi na realne wyzwania zespołów produkcyjnych. Opanuj zaawansowany system typów, generyki i architekturę typowania, które podnoszą bezpieczeństwo i szybkość rozwoju projektów.',
    highlights: [
      'Najnowsze możliwości TypeScript 5 w połączeniu z React 19',
      'Zaawansowane typy generyczne, warunkowe i wnioskowanie typów bez zgadywania',
      'Praktyczne zadania, wyzwania koderskie i wzorce z produkcji',
      'Dobre praktyki integracji typów z API, formularzami i stanem aplikacji',
    ],
    stats: 'Praktyczny kurs · TS 5 & React 19',
    ctaLabel: 'Sprawdź Opanuj TypeScript',
    href: 'https://opanujtypescript.pl',
    accent: 'typescript',
    techStack: ['TypeScript 5', 'React 19', 'Generics', 'Type Safety', 'DX'],
  },
];

export const ECOSYSTEM_TOOLS = [
  {
    tag: 'Benchmark LLM',
    title: '10xBench.ai',
    description:
      'Publiczny benchmark mierzący modele AI na realnych zadaniach programistycznych — porównuj jakość, koszt i powtarzalność na danych, nie na przeczuciu.',
    href: 'https://10xbench.ai',
    cta: 'Zobacz ranking',
  },
  {
    tag: 'Open Source CLI',
    title: '10xCLI',
    description:
      'Skille, prompty i reguły z 10xDevs prosto w Twoim terminalu. Jedna komenda instaluje artefakty do katalogów Claude Code, Cursora czy Copilota.',
    href: 'https://github.com/przeprogramowani',
    cta: 'Zobacz na GitHubie',
    code: 'npm install -g @przeprogramowani/10x-cli',
  },
  {
    tag: 'Reguły AI dla zespołów',
    title: '10xRules.ai',
    description:
      'Visual Rule Builder i zarządzanie regułami oraz promptami zespołowymi dla ponad 140 frameworków i bibliotek z funkcjami Smart Import.',
    href: 'https://10xrules.ai',
    cta: 'Poznaj 10xRules',
  },
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    avatar: '/images/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Wcześniej Lead Engineer i Engineering Manager w globalnych firmach produktowych takich jak DAZN i Cabify. Full-stack developer z doświadczeniem w .NET/C#, Java, Node.js, Angular i TypeScript.',
    highlights: [
      'Były Lead Engineer & Manager w DAZN i Cabify',
      'Prelegent na 4Developers, ReactiveConf i InfoShare',
      'Kontrybutor Open Source (CursorLens, openapi-typescript)',
    ],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
    specialties: ['AI-Native SDLC', 'TypeScript', 'Node.js', '.NET / C#', 'Architektura'],
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    avatar: '/images/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem. Pasjonat neurobiologii, projektujący materiały edukacyjne w oparciu o badania nad skutecznym uczeniem się. Twórca „Opanuj AI Podcast” — najpopularniejszego technicznego podcastu o LLM w Polsce.',
    highlights: [
      'Lead techniczny Platformy Frontendowej w SmartRecruiters',
      'Twórca Opanuj AI Podcast — topowego podcastu o LLM w Polsce',
      'Entuzjasta neurobiologii i nowoczesnych metod nauki',
    ],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
    specialties: ['Frontend Architecture', 'React', 'TypeScript', 'LLM & Agenci', 'Neurobiologia nauki'],
  },
];

export const TRUSTED_COMPANIES = [
  'SmartRecruiters',
  'Callstack',
  'Huuuge Games',
  'Autodesk',
  'Future Processing',
  'Euvic',
  'edrone',
  'Xfive',
  'Strabag',
  'Nutridome',
];

export const MILESTONES: Milestone[] = [
  {
    year: '2019',
    title: 'Początek Przeprogramowanych',
    description:
      'Start projektu po godzinach — pierwsze odcinki podcastu, materiały na YouTube i manifest „szerszego spojrzenia na programowanie”.',
  },
  {
    year: '2020–2022',
    title: 'Opanuj JavaScript i budowa społeczności',
    description:
      'Pierwszy flagowy kurs fundamentowy, cotygodniowy newsletter 3-2-1 oraz setki godzin technicznych rozmów z liderami polskiego IT.',
  },
  {
    year: '2023–2024',
    title: 'Opanuj Frontend, Opanuj TypeScript i Opanuj AI',
    description:
      'Premiera kompleksowych programów dla profesjonalistów (ponad 400 absolwentów Opanuj Frontend) oraz start Opanuj AI Podcast.',
  },
  {
    year: '2025–2026',
    title: 'Ekosystem 10xDevs, 10xBench.ai i 10xCLI',
    description:
      'Kolejne edycje flagowego programu AI-Native Software Engineering, własne benchmarki modeli LLM oraz narzędzia Open Source wspierające zespoły inżynierskie.',
  },
];

export const PILLARS = [
  {
    title: 'Architektura i rzemiosło',
    description:
      'Wychodzimy poza składnię i tutoriale. Uczymy decyzji architektonicznych, testowania i jakości kodu, które działają w wieloletnich systemach produkcyjnych.',
  },
  {
    title: 'AI-Native Engineering',
    description:
      'Świadomie łączymy potencjał modeli LLM i agentów AI z twardą inżynierią oprogramowania. Stawiamy na proces, weryfikację i mierzalne wyniki.',
  },
  {
    title: 'Biznes i rozwój osobisty',
    description:
      'Najlepsi programiści rozumieją produkt, zespół i samych siebie. Łączymy głęboką technologię z kompetencjami liderskimi, komunikacją i dobrostanem w IT.',
  },
];
