export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface Founder {
  id: string;
  name: string;
  initials: string;
  role: string;
  tagline: string;
  bio: string;
  experience: string[];
  specialties: string[];
  linkedin: string;
  accent: 'amber' | 'cobalt';
}

export interface EcosystemTool {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  description: string;
  command?: string;
  metrics?: string;
  url: string;
  ctaLabel: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const SITE = {
  name: 'Przeprogramowani',
  domain: 'Przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Polska platforma edukacyjna dla ambitnych programistów. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty o AI i technologii, kanał YouTube oraz cotygodniowy newsletter 3-2-1.',
  email: 'kontakt@przeprogramowani.pl',
  foundedYear: 2019,
  yearsOnMarket: '7+',
  socials: {
    youtube: 'https://www.youtube.com/c/przeprogramowani',
    spotifyOpanujAI: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
    spotifyPrzeprogramowani: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    applePodcasts: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
    substack: 'https://przeprogramowani.substack.com',
    github: 'https://github.com/przeprogramowani',
    facebook: 'https://www.facebook.com/przeprogramowani',
    instagram: 'https://www.instagram.com/przeprogramowani',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Kursy', href: '/#kursy' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
  { label: 'O nas', href: '/o-nas' },
];

export const IMPACT_STATS = [
  { value: '8 100+', label: 'absolwentów 10xDevs', detail: 'AI-Native Software Engineering' },
  { value: '7+ lat', label: 'na rynku edukacji IT', detail: 'Praktyczna wiedza od 2019 r.' },
  { value: '1 500+', label: 'devów w O:FE i O:JS', detail: 'Frontend, JS & TypeScript' },
  { value: '7 800+', label: 'słuchaczy podcastów', detail: 'Opanuj.AI & ft. Gość' },
] as const;

export const FOUNDERS: Founder[] = [
  {
    id: 'przemek-smyrdek',
    name: 'Przemek Smyrdek',
    initials: 'PS',
    role: 'Co-founder, Przeprogramowani',
    tagline: 'Architektura, Full-Stack & AI-Native Engineering',
    bio: 'Autor programów edukacyjnych, kursów i podcastów dla programistów. Doświadczony Lead Engineer i Engineering Manager pracujący wcześniej m.in. w DAZN oraz Cabify. Prelegent na największych konferencjach technologicznych (4Developers, ReactiveConf, InfoShare) i aktywny kontrybutor Open Source.',
    experience: ['DAZN', 'Cabify', '4Developers / ReactiveConf / InfoShare'],
    specialties: ['AI-Native SDLC', 'TypeScript', 'Node.js', 'Angular', '.NET / C#', 'Open Source'],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
    accent: 'amber',
  },
  {
    id: 'marcin-czarkowski',
    name: 'Marcin Czarkowski',
    initials: 'MC',
    role: 'Co-founder, Przeprogramowani',
    tagline: 'Platforma Frontendowa, Neuronauka & Opanuj.AI',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem komercyjnym. Pasjonat neurobiologii i badań nad efektywnym uczeniem się, co bezpośrednio przekłada na metodykę naszych programów. Twórca „Opanuj.AI Podcast” — najpopularniejszego technicznego podcastu o LLM w Polsce.',
    experience: ['SmartRecruiters', 'Opanuj.AI Podcast', '10+ lat w IT'],
    specialties: ['React', 'TypeScript', 'Frontend Architecture', 'LLM & AI', 'Node.js', 'Neurodidactics'],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
    accent: 'cobalt',
  },
];

export const VALUES = [
  {
    index: '01',
    title: 'Szersze spojrzenie na kod',
    description:
      'Frameworki przychodzą i odchodzą. Najlepsi inżynierowie łączą solidny warsztat techniczny ze zrozumieniem architektury, produktu, biznesu i współpracy w zespole.',
  },
  {
    index: '02',
    title: 'Proces ponad hype',
    description:
      'Sztuczna inteligencja nie działa na autopilocie. Zamiast gonić za kolejnymi demkami, uczymy powtarzalnych procesów, weryfikacji i inżynieryjnego osądu.',
  },
  {
    index: '03',
    title: 'Nauka oparta na praktyce',
    description:
      'Nasze programy projektujemy w oparciu o badania nad skutecznym uczeniem się: realne projekty produkcyjne, codzienne wsparcie mentorów i żywa społeczność.',
  },
  {
    index: '04',
    title: 'Otwarta społeczność',
    description:
      'Dzielimy się wiedzą na YouTube, w podcastach, newsletterze 3-2-1 oraz poprzez narzędzia Open Source takie jak 10xCLI i 10x-bench-kit.',
  },
] as const;

export const MILESTONES: Milestone[] = [
  {
    year: '2019',
    title: 'Start projektu Przeprogramowani',
    description:
      'Rusza kanał YouTube, blog i pierwsze materiały edukacyjne tworzone po godzinach z myślą o ambitnych programistach.',
  },
  {
    year: '2020–2022',
    title: 'Podcast & Opanuj JavaScript',
    description:
      'Premiera „Przeprogramowani ft. Gość” oraz pierwszych autorskich kursów technicznych, które ukończyło ponad 1 500 developerów.',
  },
  {
    year: '2023–2024',
    title: 'Pełny etat w edukacji & Opanuj Frontend / TypeScript',
    description:
      'W pełni poświęcamy się edukacji technologicznej. Powstają programy Opanuj Frontend: AI Edition, Opanuj TypeScript oraz Opanuj.AI Podcast.',
  },
  {
    year: '2025–2026',
    title: 'Era 10xDevs i ekosystem AI-Native',
    description:
      'Ponad 8 100 absolwentów programu 10xDevs, premiery narzędzi 10xBench.ai, 10xCLI oraz 10xRules.ai i przygotowania do edycji 10xDevs 5.0.',
  },
];

export const TRUSTED_COMPANIES = [
  'Huuuge Games',
  'SmartRecruiters',
  'Future Processing',
  'Callstack',
  'Autodesk',
  'Euvic',
  'Strabag',
  'edrone',
  'Xfive',
  'Nutridome',
] as const;

export const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  {
    id: '10xbench',
    badge: 'Nasz benchmark',
    name: '10xBench.ai',
    tagline: 'Wybieraj modele AI na podstawie danych, nie przeczuć',
    description:
      'Mierzymy i porównujemy modele LLM na prawdziwych zadaniach programistycznych (18 modeli, 142 ocenione próby). Z otwartym zestawem 10x-bench-kit uruchomisz testy na własnym repozytorium.',
    metrics: '18 modeli · 142 próby',
    url: 'https://10xbench.ai',
    ctaLabel: 'Zobacz ranking modeli',
  },
  {
    id: '10xcli',
    badge: 'Open Source',
    name: '10xCLI',
    tagline: 'Skille, prompty i reguły 10xDevs prosto w terminalu',
    description:
      'Jedno polecenie układa gotowe skille i reguły w strukturze Claude Code, Cursora, Copilota lub Codexa — bez ręcznego kopiowania plików.',
    command: 'npm install -g @przeprogramowani/10x-cli',
    url: 'https://github.com/przeprogramowani/10x-cli',
    ctaLabel: 'Zobacz na GitHubie',
  },
  {
    id: '10xrules',
    badge: 'Narzędzie dla zespołów',
    name: '10xRules.ai',
    tagline: 'Reguły AI i biblioteka promptów w jednym miejscu',
    description:
      'Visual Rule Builder obsługujący 140+ frameworków, Smart Import z package.json oraz współdzielona biblioteka promptów z kontrolą dostępu dla organizacji.',
    metrics: '140+ frameworków',
    url: 'https://10xrules.ai',
    ctaLabel: 'Wypróbuj 10xRules.ai',
  },
];

export const NEWSLETTER_POINTS = [
  { count: '3', label: 'rekomendacje techniczne', description: 'Narzędzia, artykuły i architektura, które warto znać w tym tygodniu.' },
  { count: '2', label: 'rekomendacje rozwojowe', description: 'Praca w zespole, kariera, produktywność i biznes w świecie IT.' },
  { count: '1', label: 'bonus niespodzianka', description: 'Nieoczywista inspiracja, książka, narzędzie lub zakulisowa notatka.' },
] as const;
