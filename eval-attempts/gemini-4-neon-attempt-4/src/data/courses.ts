export interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  title: string;
  command: string;
  description: string;
  artifacts: string[];
  output: string[];
}

export interface Course {
  id: string;
  category: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  stats: string;
  highlights: string[];
  stack: string[];
  url: string;
  ctaLabel: string;
  accent: 'amber' | 'cobalt' | 'emerald' | 'violet';
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  course: string;
}

export const HERO_10XDEVS = {
  eyebrow: 'Flagowy program Przeprogramowanych · Edycja 5.0 (Wiosna 2027)',
  title: '10xDevs — Czas na AI-Native Software Engineering',
  description:
    'Nowe oblicze programowania z wykorzystaniem Generatywnego AI. Poznaj sprawdzony 10xWorkflow, Core Skill Chains i techniki orkiestracji agentów AI w całym cyklu wytwarzania oprogramowania — od planowania po produkcję.',
  primaryCta: {
    label: 'Dołącz do listy oczekujących',
    href: 'https://10xdevs.pl',
  },
  secondaryCta: {
    label: 'Zobacz wszystkie kursy',
    href: '#kursy',
  },
  metrics: [
    { value: '8 100+', label: 'absolwentów' },
    { value: '5 / 5', label: 'średnia ocena' },
    { value: '5+1 tyg.', label: 'praktyki z projektem' },
    { value: '10x-bench-kit', label: 'bonus na waitliście' },
  ],
} as const;

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'plan',
    step: '01',
    label: 'Planowanie',
    title: 'Event Storming & Specyfikacja z Agentem',
    command: '10x get --module event-storming --target claude-code',
    description:
      'Zanim powstanie pierwsza linijka kodu, porządkujemy domenę, wymagania i decyzje architektoniczne w ustrukturyzowanych artefaktach dla AI.',
    artifacts: ['PRD.md', 'architecture.md', 'CLAUDE.md'],
    output: [
      '✓ Pobrano skille planowania do .claude/skills/',
      '✓ Wygenerowano mapę zdarzeń domenowych (12 bounded contexts)',
      '✓ Kontrakt API i kryteria akceptacji gotowe do implementacji',
    ],
  },
  {
    id: 'skills',
    step: '02',
    label: 'Skill Chains',
    title: 'Od prostych promptów do Core Skill Chain',
    command: '10x rules sync --stack astro,react,typescript',
    description:
      'Zamieniamy jednorazowe prompty w powtarzalne łańcuchy umiejętności i reguły zespołowe, które wymuszają spójne standardy w dużych repozytoriach.',
    artifacts: ['.claude/skills/', '.cursor/rules/', '10xRules.ai'],
    output: [
      '✓ Zsynchronizowano 6 reguł warstwy frontend & testing',
      '✓ Aktywowano Core Skill Chain: spec → plan → implement → review',
      '✓ Spójność kontekstu potwierdzona na repozytorium monorepo',
    ],
  },
  {
    id: 'agents',
    step: '03',
    label: 'Orkiestracja',
    title: 'Praca ze stadem agentów (herdr)',
    command: 'herdr run --agents claude-code,codex,cursor --isolated',
    description:
      'Uruchamiamy wyspecjalizowanych agentów równolegle w izolowanych gałęziach — każdy realizuje precyzyjnie zdefiniowane zadanie bez konfliktów.',
    artifacts: ['Claude Code', 'Codex', 'Cursor Agent'],
    output: [
      '▶ agent/ui-builder      → komponenty React + Tailwind [OK]',
      '▶ agent/api-worker      → endpointy Cloudflare Edge   [OK]',
      '▶ agent/test-runner     → testy E2E Playwright 24/24  [OK]',
    ],
  },
  {
    id: 'verify',
    step: '04',
    label: 'Produkcja',
    title: 'Weryfikacja, Benchmarki i Code Review',
    command: '10x bench --suite production-eval --runs 5',
    description:
      'Mierzymy jakość, koszt i czas modeli na realnych zadaniach zamiast zgadywać. Inżynier zachowuje pełną kontrolę nad architekturą i jakością wdrożenia.',
    artifacts: ['10xBench.ai', 'CI/CD Quality Gate', 'Human Review'],
    output: [
      '✓ Średni wynik jakości: 92.0% (5/5 powtarzalnych prób)',
      '✓ Zero regresji typów TypeScript i testów integracyjnych',
      '✓ Gotowe do wdrożenia na produkcję (Cloudflare Edge)',
    ],
  },
];

export const COURSES: Course[] = [
  {
    id: 'opanuj-frontend',
    category: 'Frontend Architecture',
    badge: '4 edycje · AI Edition',
    title: 'Opanuj Frontend: AI Edition',
    subtitle: 'Zostań kompletnym frontend developerem i buduj niezawodne aplikacje w skali',
    description:
      'Intensywne, 10-tygodniowe szkolenie obejmujące 5 obszernych modułów: nowoczesny frontend, testowanie, automatyzację CI/CD, open source oraz architekturę aplikacji webowych w epoce AI.',
    duration: '10 tygodni · 5 modułów',
    stats: '383+ absolwentów',
    highlights: [
      'Zarządzanie stanem, przepływ danych i architektura dużych aplikacji',
      'Testowanie frontendu, bezpieczeństwo API i optymalizacja wydajności',
      'CI/CD z GitHub Actions oraz wdrożenia na Vercel, Netlify i AWS',
      'Design systemy, mikrofrontendy i codzienne wsparcie seniorów',
    ],
    stack: ['React', 'TypeScript', 'Vitest / Playwright', 'GitHub Actions', 'AI Workflow'],
    url: 'https://www.opanujfrontend.pl',
    ctaLabel: 'Poznaj Opanuj Frontend',
    accent: 'cobalt',
    featured: true,
  },
  {
    id: 'opanuj-typescript',
    category: 'TypeScript 5 & React 19',
    badge: 'Frontend Pro · 40+ ćwiczeń',
    title: 'Opanuj TypeScript',
    subtitle: 'Buduj bezpieczne i skalowalne aplikacje produkcyjne z TypeScript 5 i React 19',
    description:
      'Praktyczny kurs dla developerów, którzy chcą wyjść poza podstawowe typy. Nauczysz się świadomie stosować typy generyczne, warunkowe i mapowane oraz wzorce typowania w ekosystemie Reacta.',
    duration: 'Kurs online · 40+ ćwiczeń',
    stats: '1 500+ devów w O:FE i O:JS',
    highlights: [
      'Praktyczne typy generyczne na przykładach z realnych bibliotek i komponentów',
      'Wzorce typowania komponentów, hooków i stanu w React 19',
      'Zaawansowana inferencja, typy warunkowe i mapowane bez zbędnego over-engineeringu',
      'Świadome decyzje o poziomie typowania na produkcji + wsparcie mentorów',
    ],
    stack: ['TypeScript 5', 'React 19', 'Generics', 'Type Inference', 'Strict Mode'],
    url: 'https://www.opanujtypescript.pl',
    ctaLabel: 'Poznaj Opanuj TypeScript',
    accent: 'emerald',
    featured: true,
  },
  {
    id: '10xdevs',
    category: 'AI-Native Engineering',
    badge: 'Bestseller · 8 100+ absolwentów',
    title: '10xDevs 5.0',
    subtitle: 'Programuj z AI na poziomie produkcyjnym dzięki powtarzalnemu 10xWorkflow',
    description:
      'Nasz flagowy 5+1-tygodniowy program z projektem końcowym i certyfikatem. Uczymy pracy z agentami AI, dużymi repozytoriami, Core Skill Chains oraz pełnym AI-Native SDLC.',
    duration: '5+1 tygodni · Wiosna 2027',
    stats: '8 100+ absolwentów · 5/5',
    highlights: [
      'Kompletny 10xWorkflow od Event Stormingu po produkcyjne wdrożenie',
      'Orkiestracja Claude Code, Cursora i Codexa w jednym spójnym procesie',
      'Praca na realnym projekcie końcowym i dostęp do 10x-bench-kit',
      'Dostęp do największej polskiej społeczności AI-Native developerów',
    ],
    stack: ['Claude Code', 'Cursor', 'Codex', '10xCLI', 'AI-Native SDLC'],
    url: 'https://10xdevs.pl',
    ctaLabel: 'Zapisz się na waitlistę',
    accent: 'amber',
  },
  {
    id: 'opanuj-ai',
    category: 'Ekosystem Gen AI',
    badge: 'Warsztaty · Podcast · Ebooki',
    title: 'Opanuj.AI',
    subtitle: 'Centrum praktycznej wiedzy o sztucznej inteligencji dla inżynierów',
    description:
      'Portal łączący techniczny podcast, artykuły, darmowe ebooki i dedykowane warsztaty AI. Idealny punkt startowy, jeśli chcesz regularnie śledzić zmiany w modelach LLM i narzędziach.',
    duration: 'Dostęp stały · Darmowe zasoby',
    stats: '4 000+ słuchaczy podcastu',
    highlights: [
      'Regularne analizy nowych modeli i narzędzi programistycznych AI',
      'Darmowe ebooki i przewodniki wdrożeniowe dla programistów',
      'Najpopularniejszy techniczny podcast o LLM i agentach w Polsce',
    ],
    stack: ['LLM', 'Agenci AI', 'Warsztaty', 'Ebooki'],
    url: 'https://opanuj.ai',
    ctaLabel: 'Odwiedź Opanuj.AI',
    accent: 'violet',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Nauczyłem się konfigurować środowisko tak, żeby AI pracowało dla mnie, a nie na odwrót. Ogromna zmiana w jakości codziennej pracy.',
    author: 'Mariusz Szustka',
    role: 'Senior SysOps Engineer, PSE Innowacje',
    course: '10xDevs',
  },
  {
    quote:
      '10xDevs to takie konkretne mięcho, które można wziąć i na dzień dobry w pracy rzeczywiście poczujesz różnicę w dowożeniu zadań.',
    author: 'Kacper Kustra',
    role: 'Software Engineer',
    course: '10xDevs',
  },
  {
    quote:
      'Chłopaki nie leją wody. Podczas sesji pokazywali nawet sytuacje, gdy coś teoretycznie powinno działać, a nie zadziałało — i jak to od razu rozwiązać.',
    author: 'Grzegorz Łukasik',
    role: 'Prompt Engineer',
    course: '10xDevs',
  },
];
