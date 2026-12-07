export type CourseAccent = 'violet' | 'ember' | 'frost';

export interface Course {
  slug: string;
  name: string;
  edition: string;
  tagline: string;
  description: string;
  url: string;
  accent: CourseAccent;
  badge?: string;
  stats: { value: string; label: string }[];
  features: string[];
  tags: string[];
  cta: string;
}

export const COURSES: Course[] = [
  {
    slug: '10xdevs',
    name: '10xDevs',
    edition: 'Edycja 5.0 — wiosna 2027',
    tagline: 'AI-Native Software Engineering',
    description:
      'Praktyczny program o współpracy z agentami AI w całym cyklu wytwarzania oprogramowania — od researchu i planowania, przez implementację, po produkcję. Bez zgadywania, bez halucynacji, bez chaosu.',
    url: 'https://10xdevs.pl',
    accent: 'violet',
    badge: 'Bestseller',
    stats: [
      { value: '8100+', label: 'absolwentów' },
      { value: '5/5', label: 'średnia ocena' },
      { value: '5+1', label: 'tygodni programu' },
    ],
    features: [
      'Context Engineering, skille, komendy i subagenci',
      'Claude Code, Cursor, Codex i MCP w praktyce',
      'Projekt AI-First MVP wdrożony na produkcję',
      'AI w procesach zespołowych: review, estymacje, onboarding',
    ],
    tags: ['Claude Code', 'Cursor', 'MCP', 'Context Engineering'],
    cta: 'Dołącz do listy oczekujących',
  },
  {
    slug: 'opanuj-frontend',
    name: 'Opanuj Frontend',
    edition: 'AI Edition • 4 edycje',
    tagline: 'Zostań kompletnym frontend developerem',
    description:
      'Intensywne, 10-tygodniowe szkolenie z wzorców, testowania, CI/CD, open source i architektury aplikacji webowych — z codziennym wsparciem senior frontend developerów.',
    url: 'https://www.opanujfrontend.pl',
    accent: 'ember',
    stats: [
      { value: '10', label: 'tygodni nauki' },
      { value: '25+5', label: 'lekcji, w tym AI' },
      { value: '~400', label: 'absolwentów' },
    ],
    features: [
      '5 modułów: od wzorców i stanu po architekturę',
      'Testy z Vitest i Playwright, CI/CD z GitHub Actions',
      'Lekcje AI Edition w każdym module programu',
      'Spotkania LIVE i konsultacje z ekspertami branży',
    ],
    tags: ['React / Vue / Angular', 'Vitest', 'Playwright', 'GitHub Actions'],
    cta: 'Poznaj program',
  },
  {
    slug: 'opanuj-typescript',
    name: 'Opanuj TypeScript',
    edition: 'Frontend Pro',
    tagline: 'Niezawodne aplikacje z TypeScript i React',
    description:
      'Praktyczny kurs typów generycznych, zaawansowanego typowania i produkcyjnych wzorców w ekosystemie React 19 i TypeScript 5. Ponad 40 ćwiczeń i wiedza z 10+ lat pracy na frontendzie.',
    url: 'https://www.opanujtypescript.pl',
    accent: 'frost',
    stats: [
      { value: '40+', label: 'ćwiczeń praktycznych' },
      { value: '2', label: 'moduły: Core i React' },
      { value: 'TS 5', label: '+ React 19' },
    ],
    features: [
      'Generyki, typy mapowane i warunkowe w praktyce',
      'Typowanie komponentów, hooków i zarządzania stanem',
      'SWR, React Query, Zod, tRPC i Astro 5',
      'Wsparcie mentorów i społeczności uczestników',
    ],
    tags: ['TypeScript 5', 'React 19', 'Zod', 'tRPC'],
    cta: 'Poznaj kurs',
  },
];