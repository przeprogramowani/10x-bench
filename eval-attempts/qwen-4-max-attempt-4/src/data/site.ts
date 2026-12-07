export const SITE = {
  name: 'Przeprogramowani',
  domain: 'przeprogramowani.pl',
  url: 'https://przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Przeprogramowani to miejsce, w którym programowanie spotyka się z rozwojem osobistym. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty oraz kanał YouTube dla programistów.',
  email: 'kontakt@przeprogramowani.pl',
  youtube: 'https://www.youtube.com/@Przeprogramowani',
  youtubeChannelId: 'UCb2Y3vMeD6N4WDt5Acw7Arw',
  newsletter: 'https://przeprogramowani.pl/newsletter',
  socials: {
    facebook: 'https://facebook.com/przeprogramowani',
    instagram: 'https://instagram.com/przeprogramowani',
    linkedin: 'https://www.linkedin.com/company/przeprogramowani/',
  },
};

export const NAV = [
  { label: 'Start', href: '/' },
  { label: 'O nas', href: '/o-nas' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
  { label: 'Kursy', href: '/#kursy' },
];

export interface Course {
  id: string;
  name: string;
  edition: string;
  badge: string;
  url: string;
  description: string;
  features: string[];
  cta: string;
  note: string;
  highlight?: boolean;
}

export const COURSES: Course[] = [
  {
    id: '10xdevs',
    name: '10xDevs',
    edition: '5.0',
    badge: 'Bestseller',
    url: 'https://10xdevs.pl',
    description:
      'AI-Native Software Engineering w praktyce. Naucz się powtarzalnego 10xWorkflow: od researchu i planowania, przez implementację z agentami AI, po wdrożenie na produkcję.',
    features: [
      '5+1 tygodni nauki z Przemkiem i Marcinem',
      'Context Engineering, Cursor, Claude Code i MCP',
      'Własny projekt full-stack (Docker + Cloudflare)',
      'Certyfikat i społeczność 2000+ developerów',
    ],
    cta: 'Dołącz do waitlisty',
    note: 'Kolejna edycja: wiosna 2027 • 8100+ absolwentów • ocena 5/5',
    highlight: true,
  },
  {
    id: 'opanuj-frontend',
    name: 'Opanuj Frontend',
    edition: 'AI Edition',
    badge: '10 tygodni',
    url: 'https://opanujfrontend.pl',
    description:
      'Intensywne szkolenie, które przygotuje Cię do tworzenia zaawansowanych aplikacji webowych — niezależnie od frameworka. Jakość, testy, CI/CD i architektura.',
    features: [
      '25 lekcji + 5 lekcji o praktycznym AI',
      'Testy z Vitest i Playwright, bezpieczna komunikacja z API',
      'CI/CD z GitHub Actions, wdrożenia na AWS',
      'Design systemy, monorepo i mikrofrontendy',
    ],
    cta: 'Zobacz program',
    note: '383+ programistów przyspieszyło swój rozwój',
  },
  {
    id: 'opanuj-typescript',
    name: 'Opanuj TypeScript',
    edition: 'Frontend Pro',
    badge: 'TS 5 + React 19',
    url: 'https://opanujtypescript.pl',
    description:
      'Praktyczny kurs dla developerów, którzy chcą wykorzystać pełen potencjał TypeScripta w pracy z Reactem 19 i budować niezawodne aplikacje na produkcji.',
    features: [
      'Typy generyczne, mapowane i warunkowe w praktyce',
      'Typowanie komponentów, hooków i stanu aplikacji',
      'SWR, React Query, Zod, tRPC i Astro 5',
      '40+ ćwiczeń i wsparcie mentorów',
    ],
    cta: 'Zobacz kurs',
    note: '121+ programistów • 1500+ devów przeszkolonych w O:FE i O:JS',
  },
];

export const FOUNDERS = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    photo: '/img/przemek.webp',
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
    short:
      'Autor programów edukacyjnych, kursów i podcastów. Lead Engineer i Manager w DAZN i Cabify.',
    bio: 'Full-stack developer (.NET/C#, Java, Node.js, Angular, TypeScript). Prelegent na 4Developers, ReactiveConf i InfoShare. Kontrybutor Open Source (CursorLens, openapi-typescript). Autor publikacji technicznych m.in. w Magazynie Programista i Increment by Stripe.',
    tags: ['.NET/C#', 'Node.js', 'TypeScript', 'Angular', 'Leadership'],
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    photo: '/img/marcin.webp',
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
    short:
      'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem.',
    bio: 'Entuzjasta neurobiologii, tworzący materiały edukacyjne w oparciu o badania nad uczeniem się. Twórca „Opanuj AI Podcast” — najpopularniejszego technicznego podcastu o LLM w Polsce. Specjalista TypeScript, React i Node.js.',
    tags: ['TypeScript', 'React', 'Node.js', 'Frontend Platform', 'Neuronauka'],
  },
];

export const STATS = [
  { value: '8100+', label: 'absolwentów 10xDevs' },
  { value: '21k+', label: 'subskrypcji na YouTube' },
  { value: '7 lat', label: 'na rynku edukacji IT' },
  { value: '15k+', label: 'programistów w społeczności' },
];

export const BRANDS = [
  'Huuuge Games',
  'SmartRecruiters',
  'Autodesk',
  'Callstack',
  'Future Processing',
  'Euvic',
  'Xfive',
  'edrone',
  'Strabag',
  'Nutridome',
  'Allegro',
  'Schibsted',
  'Ringier Axel Springer',
  'DPD Group',
  'CENEO',
];

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatViews(views: number): string {
  if (views >= 1000) return `${(views / 1000).toFixed(1).replace('.', ',')} tys.`;
  return String(views);
}