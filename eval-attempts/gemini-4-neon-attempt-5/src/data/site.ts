export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  badge?: string;
}

export interface Course {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  ctaLabel: string;
  accent: 'rose' | 'teal' | 'blue' | 'amber';
  stats: string;
  duration: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
}

export interface Founder {
  name: string;
  role: string;
  image: string;
  bio: string;
  experience: string[];
  skills: string[];
  linkedin: string;
  quote: string;
}

export interface Partner {
  name: string;
  category: string;
}

export const SITE = {
  name: 'Przeprogramowani',
  domain: 'przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Polska platforma edukacyjna dla ambitnych programistów. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty Opanuj.AI i Przeprogramowani, kanał YouTube oraz newsletter 3-2-1.',
  email: 'kontakt@przeprogramowani.pl',
  foundedYear: 2018,
  yearsActive: '7+',
  socials: {
    youtube: 'https://www.youtube.com/@Przeprogramowani',
    youtubeVideos: 'https://www.youtube.com/c/przeprogramowani/videos',
    spotifyOpanujAI: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    spotifyPrzeprogramowani: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
    appleOpanujAI: 'https://podcasts.apple.com/pl/podcast/opanuj-ai-podcast/id1690353799',
    applePrzeprogramowani: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1471770526',
    rssOpanujAI: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
    rssPrzeprogramowani: 'https://anchor.fm/s/c72d808/podcast/rss',
    newsletter: 'https://przeprogramowani.substack.com',
    github: 'https://github.com/przeprogramowani',
    cliRepo: 'https://github.com/przeprogramowani/10x-cli',
    tenXDevs: 'https://10xdevs.pl',
    tenXBench: 'https://10xbench.ai',
    opanujAI: 'https://opanuj.ai',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Strona główna', href: '/' },
  { label: 'Kursy', href: '/#kursy' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
  { label: 'O nas', href: '/o-nas' },
];

export const HERO_10XDEVS = {
  eyebrow: 'Flagowy program Przeprogramowanych',
  editionBadge: '10xDevs 5.0 · Wiosna 2027',
  titleLead: '10xDevs',
  titleHighlight: 'AI-Native Software Engineering',
  description:
    'Nowe oblicze inżynierii oprogramowania z Generatywnym AI. Praktyczny 10xWorkflow, Context Engineering, Skill Chains i praca z agentami AI (Claude Code, Cursor, Codex) w całym cyklu wytwarzania oprogramowania.',
  ctaPrimary: {
    label: 'Zapisz się na listę oczekujących',
    href: 'https://10xdevs.pl',
  },
  ctaSecondary: {
    label: 'Zobacz nasze kursy',
    href: '#kursy',
  },
  metrics: [
    { value: '8 100+', label: 'absolwentów programu' },
    { value: '5.0 / 5', label: 'średnia ocena edycji' },
    { value: '100%', label: 'praktyki produkcyjnej' },
  ],
  workflowSteps: [
    {
      cmd: 'npm install -g @przeprogramowani/10x-cli',
      output: '✓ Installed 10x-cli — Context Engineering & AI-Native SDLC toolkit',
    },
    {
      cmd: '10x get m1l1 --agent claude-code',
      output: '→ Synced skills to .claude/skills/ · rules to CLAUDE.md · specs to .ai/',
    },
    {
      cmd: '10x bench --suite frontend-ts',
      output: '★ Benchmark ready · Compare top LLMs on real engineering tasks',
    },
  ],
};

export const COURSES: Course[] = [
  {
    id: 'opanuj-frontend',
    badge: 'Frontend · AI Edition',
    title: 'Opanuj Frontend: AI Edition',
    subtitle: 'Kompleksowy program dla nowoczesnych frontend developerów',
    description:
      'Intensywne 10-tygodniowe szkolenie obejmujące 5 obszernych modułów: wzorce i jakość kodu, testowanie aplikacji, budowanie reużywalnych bibliotek i Open Source, automatyzację CI/CD oraz architekturę aplikacji webowych w erze AI.',
    url: 'https://opanujfrontend.pl',
    ctaLabel: 'Poznaj Opanuj Frontend',
    accent: 'teal',
    stats: '4 edycje · ~400 absolwentów',
    duration: '10 tygodni · 5 modułów',
    highlights: [
      'Architektura skalowalnych aplikacji webowych i wzorce projektowe',
      'Strategia testowania (unit, integracyjne, E2E) oraz CI/CD z GitHub Actions',
      'Tworzenie własnych bibliotek, Design Systems i kontrybucja do Open Source',
      'Świadome wykorzystanie narzędzi AI w codziennej pracy frontendowej',
    ],
    tags: ['React', 'Architektura', 'Testowanie', 'CI/CD', 'Open Source', 'AI'],
    featured: true,
  },
  {
    id: 'opanuj-typescript',
    badge: 'TypeScript 5 · React 19',
    title: 'Opanuj TypeScript',
    subtitle: 'Frontend Pro — produkcyjne typowanie bez zgadywania',
    description:
      'Praktyczne szkolenie skoncentrowane na najnowszym TypeScript 5 w połączeniu z React 19. Podnieś jakość projektów działających na produkcji, opanuj zaawansowane typy generyczne i podejmuj świadome decyzje architektoniczne.',
    url: 'https://opanujtypescript.pl',
    ctaLabel: 'Poznaj Opanuj TypeScript',
    accent: 'blue',
    stats: 'TypeScript 5 + React 19',
    duration: 'Praktyczne moduły + zadania',
    highlights: [
      'Zaawansowane typy generyczne, warunkowe, mapowane i template literal types',
      'Bezpieczne typowanie komponentów, hooków i akcji w React 19',
      'Walidacja danych na granicach systemu, kontrakty API i refaktoryzacja',
      'Praktyczne wzorce podnoszące niezawodność dużych baz kodu na produkcji',
    ],
    tags: ['TypeScript 5', 'React 19', 'Generics', 'Type Safety', 'Produkcja'],
    featured: true,
  },
  {
    id: '10xdevs',
    badge: 'Bestseller · AI-Native',
    title: '10xDevs',
    subtitle: 'AI-Native Software Engineering dla developerów i zespołów',
    description:
      'Nasz flagowy program, który ukończyło ponad 8 100 programistów. Od Context Engineeringu i plików reguł (AGENTS.md / CLAUDE.md) po orkiestrację agentów AI, testy, code review i nowoczesne AI-Native SDLC.',
    url: 'https://10xdevs.pl',
    ctaLabel: 'Lista oczekujących 5.0',
    accent: 'rose',
    stats: '8 100+ absolwentów · 5/5',
    duration: 'Edycja 5.0 · Wiosna 2027',
    highlights: [
      'Praktyczny 10xWorkflow w Claude Code, Cursor, Codex i Gemini CLI',
      'Context Engineering, Skill Chains oraz zespołowe rejestry artefaktów AI',
      'Event Storming, architektura i automatyczna weryfikacja jakości z agentami',
      'Dostęp do ekosystemu narzędzi: 10xCLI, 10xRules oraz 10xBench',
    ],
    tags: ['Claude Code', 'Cursor', 'Agents', 'Context Engineering', 'SDLC'],
  },
];

export const ECOSYSTEM_PROJECTS = [
  {
    name: 'Opanuj AI',
    badge: 'Ekosystem AI',
    description:
      'Warsztaty, darmowe ebooki, newsletter i najpopularniejszy techniczny podcast o LLM w Polsce.',
    href: 'https://opanuj.ai',
    cta: 'Odwiedź opanuj.ai',
  },
  {
    name: '10xBench.ai',
    badge: 'Benchmark LLM',
    description:
      'Mierzymy i porównujemy modele AI na realnych zadaniach programistycznych — wybieraj LLM na podstawie danych, nie hype’u.',
    href: 'https://10xbench.ai',
    cta: 'Zobacz wyniki',
  },
  {
    name: '10xCLI',
    badge: 'Open Source',
    description:
      'Narzędzie CLI dostarczające skille, prompty, reguły i benchmarki 10xDevs wprost do Twojego terminala i edytora AI.',
    href: 'https://github.com/przeprogramowani/10x-cli',
    cta: 'Kod na GitHubie',
  },
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    image: '/img/profiles/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Doświadczony Lead Engineer i Engineering Manager pracujący m.in. w DAZN i Cabify. Full-stack developer łączący architekturę systemów z nowoczesnym AI-Native Software Engineeringiem.',
    experience: [
      'Lead Engineer & Manager w DAZN oraz Cabify',
      'Prelegent na 4Developers, ReactiveConf i InfoShare',
      'Kontrybutor Open Source (CursorLens, openapi-typescript, 10x-cli)',
    ],
    skills: ['TypeScript', 'Node.js', 'AI Agents', '.NET / C#', 'Java', 'Architektura'],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
    quote: 'Najlepsi inżynierowie nie ograniczają się do pisania kodu — rozumieją produkt, biznes i proces.',
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    image: '/img/profiles/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem komercyjnym. Entuzjasta neurobiologii, projektujący materiały edukacyjne w oparciu o badania nad skutecznym przyswajaniem wiedzy.',
    experience: [
      'Lead techniczny Platformy Frontendowej w SmartRecruiters',
      'Twórca „Opanuj.AI Podcast” — topowego technicznego podcastu o LLM w Polsce',
      'Projektant metodyki nauczania opartej o neurobiologię i praktykę produkcyjną',
    ],
    skills: ['TypeScript', 'React', 'Frontend Platform', 'LLM & AI', 'Node.js', 'Neurobiologia'],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
    quote: 'Dobra edukacja technologiczna zamienia złożone koncepty w trwałe nawyki inżynierskie.',
  },
];

export const VALUES = [
  {
    number: '01',
    title: 'Szersze spojrzenie',
    description:
      'Technologia to dopiero punkt wyjścia. Łączymy kod z architekturą, komunikacją w zespole, zrozumieniem biznesu i rozwojem kariery.',
  },
  {
    number: '02',
    title: 'Praktyka produkcyjna',
    description:
      'Każdy kurs, odcinek podcastu i materiał wideo opieramy na realnych problemach zespołów inżynierskich — bez teoretycznego lania wody.',
  },
  {
    number: '03',
    title: 'Świadome wykorzystanie AI',
    description:
      'AI nie zastępuje myślenia o kodzie. Uczymy, jak zachować kontrolę nad jakością, architekturą i procesem, zwielokrotniając swoją skuteczność.',
  },
  {
    number: '04',
    title: 'Społeczność i dzielenie się',
    description:
      'Od ponad 7 lat budujemy społeczność ambitnych programistów, którzy wymieniają się doświadczeniami, benchmarkami i dobrymi praktykami.',
  },
];

export const PARTNERS: Partner[] = [
  { name: 'SmartRecruiters', category: 'Product / SaaS' },
  { name: 'Huuuge Games', category: 'Gaming' },
  { name: 'Callstack', category: 'React Native & Web' },
  { name: 'Autodesk', category: 'Enterprise Software' },
  { name: 'Future Processing', category: 'Software Engineering' },
  { name: 'edrone', category: 'MarTech / AI' },
  { name: 'Xfive', category: 'Digital Product' },
  { name: 'Euvic', category: 'IT Services' },
  { name: 'Nutridome', category: 'E-commerce' },
  { name: 'Strabag', category: 'Enterprise' },
];
