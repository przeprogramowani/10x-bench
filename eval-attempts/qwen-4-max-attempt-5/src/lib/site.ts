export const NAV_LINKS = [
  { href: '/', label: 'Start' },
  { href: '/o-nas', label: 'O nas' },
  { href: '/kursy', label: 'Kursy' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/youtube', label: 'YouTube' },
] as const;

export const SITE = {
  name: 'Przeprogramowani',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Przeprogramowani.pl — edukacja technologiczna w epoce AI. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty, YouTube i newsletter dla ambitnych programistów.',
  email: 'kontakt@przeprogramowani.pl',
  youtube: 'https://www.youtube.com/c/przeprogramowani',
  youtubeChannelId: 'UCb2Y3vMeD6N4WDt5Acw7Arw',
  newsletter: 'https://przeprogramowani.substack.com',
  facebook: 'https://facebook.com/przeprogramowani',
  instagram: 'https://instagram.com/przeprogramowani',
  linkedin: 'https://www.linkedin.com/company/przeprogramowani/',
} as const;

export interface Course {
  slug: string;
  name: string;
  edition: string;
  category: string;
  url: string;
  tagline: string;
  description: string;
  highlights: string[];
  facts: { label: string; value: string }[];
  cta: string;
  accent: 'orange' | 'violet' | 'sky';
  featured?: boolean;
}

export const COURSES: Course[] = [
  {
    slug: '10xdevs',
    name: '10xDevs',
    edition: '5.0 — start wiosną 2027',
    category: 'AI-Native',
    url: 'https://10xdevs.pl',
    tagline: 'AI-Native Software Engineering',
    description:
      'Bestseller Przeprogramowanych. Praktyczny 10xWorkflow: research dużych codebase’ów, planowanie w oparciu o kamienie milowe, implementacja z agentami AI i wdrożenie full-stackowego MVP na produkcję. Bez zgadywania, bez halucynacji, bez chaosu.',
    highlights: [
      'Context Engineering: okna kontekstowe, drift, summaries, Agents.md',
      'Claude Code, Cursor, Codex i MCP w jednym, powtarzalnym workflow',
      'AI-First MVP: od pierwszej linijki kodu po Docker + Cloudflare',
      'AI w pracy zespołowej: code review, estymowanie, onboarding',
    ],
    facts: [
      { label: 'Absolwentów', value: '8100+' },
      { label: 'Tygodni nauki', value: '5+1' },
      { label: 'Ocena', value: '5/5' },
    ],
    cta: 'Dołącz do listy oczekujących',
    accent: 'orange',
    featured: true,
  },
  {
    slug: 'opanuj-frontend',
    name: 'Opanuj Frontend',
    edition: 'AI Edition',
    category: 'Frontend',
    url: 'https://www.opanujfrontend.pl',
    tagline: 'Zostań kompletnym frontend developerem',
    description:
      'Intensywne, 10-tygodniowe szkolenie z tworzenia zaawansowanych aplikacji webowych. Wzorce i praktyki podnoszące jakość kodu, testowanie, CI/CD, open source i architektura aplikacji frontendowych — niezależnie od ulubionego frameworka.',
    highlights: [
      '5 modułów: wzorce, inżynieria jakości, wdrożenia, praca zespołowa, architektura',
      '25 obszernych lekcji + 5 lekcji o praktycznym AI',
      'Testy z Vitest i Playwright, CI/CD z GitHub Actions, AWS',
      'Codzienne wsparcie senior frontend developerów i sesje LIVE',
    ],
    facts: [
      { label: 'Absolwentów', value: '~400' },
      { label: 'Edycje', value: '4' },
      { label: 'Tygodni nauki', value: '10' },
    ],
    cta: 'Poznaj program',
    accent: 'violet',
  },
  {
    slug: 'opanuj-typescript',
    name: 'Opanuj TypeScript',
    edition: 'Frontend Pro',
    category: 'TypeScript',
    url: 'https://www.opanujtypescript.pl',
    tagline: 'Buduj niezawodne aplikacje z TypeScriptem i Reactem',
    description:
      'Praktyczny kurs, który podniesie jakość Twoich produkcyjnych projektów. Typy generyczne, świadome decyzje o typowaniu i wzorce dla Reacta 19 — pracujemy z najnowszymi wersjami TypeScript 5 i React 19.',
    highlights: [
      'Moduł Core Pro: generyki, typy mapowane, warunkowe i inferencja',
      'Moduł React Pro: typowanie komponentów, hooków i stanu',
      'SWR, React Query, Zod, tRPC i Astro 5 w praktyce',
      'Ponad 40 ćwiczeń i lekcja bonusowa AI Edition',
    ],
    facts: [
      { label: 'Absolwentów', value: '121+' },
      { label: 'Ćwiczeń', value: '40+' },
      { label: 'Stack', value: 'TS 5 + React 19' },
    ],
    cta: 'Poznaj program',
    accent: 'sky',
  },
];

export const FOUNDERS = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    photo: '/img/profiles/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Lead Engineer i Manager w DAZN i Cabify. Full-stack developer (.NET/C#, Java, Node.js, Angular, TypeScript). Prelegent na 4Developers, ReactiveConf i InfoShare. Kontrybutor Open Source (CursorLens, openapi-typescript).',
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    photo: '/img/profiles/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem. Entuzjasta neurobiologii, tworzący materiały edukacyjne w oparciu o badania nad uczeniem się. Twórca „Opanuj AI Podcast” — najpopularniejszego technicznego podcastu o LLM w Polsce. Specjalista TypeScript, React, Node.js.',
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
  },
] as const;

export const BRANDS = [
  { name: 'Huuuge Games', file: 'huge.png' },
  { name: 'Nutridome', file: 'nutridome.jpg' },
  { name: 'SmartRecruiters', file: 'smartrecruiters.png' },
  { name: 'Future Processing', file: 'future-proc.png' },
  { name: 'Callstack', file: 'callstack.png' },
  { name: 'edrone', file: 'edrone.png' },
  { name: 'Xfive', file: 'xfive.png' },
  { name: 'Euvic', file: 'euvic.png' },
  { name: 'Strabag', file: 'strabag.jpg' },
  { name: 'Autodesk', file: 'autodesk.png' },
] as const;

export const SHOWS = {
  'opanuj-ai': {
    name: 'Opanuj.AI Podcast',
    listeners: 'Ponad 4000 słuchaczy',
    description: 'Comiesięczne podsumowanie najważniejszych wydarzeń ze świata AI.',
    cover: '/img/podcast/opanuj-ai.jpg',
    spotify: 'https://podcasters.spotify.com/pod/show/opanujai',
    rss: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
  },
  'ft-gosc': {
    name: 'Przeprogramowani ft. Gość',
    listeners: 'Ponad 3800 słuchaczy',
    description: 'Rozmowy dla głodnych wiedzy.',
    cover: '/img/podcast/ft-gosc.jpg',
    spotify: 'https://podcasters.spotify.com/pod/show/przeprogramowani',
    apple: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
    rss: 'https://anchor.fm/s/c72d808/podcast/rss',
  },
} as const;

export function formatDate(iso: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatViews(views: number): string {
  if (!views) return '';
  if (views >= 1000) return `${(views / 1000).toFixed(1).replace('.', ',')} tys. wyświetleń`;
  return `${views} wyświetleń`;
}