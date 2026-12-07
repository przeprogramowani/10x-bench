export interface Course {
  id: string;
  index: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  techStack: string[];
  url: string;
  ctaLabel: string;
  accent: 'cobalt' | 'sky' | 'emerald';
  featured?: boolean;
}

export const HERO_10XDEVS = {
  eyebrow: 'Flagowy program Przeprogramowanych · Edycja 5.0',
  statusPill: 'Wiosna 2027 · Lista oczekujących otwarta',
  title: '10xDevs',
  headline: 'AI-Native Software Engineering',
  description:
    'Nowe oblicze programowania z wykorzystaniem Generatywnego AI. Praktyczny 10xWorkflow, techniki i narzędzia pozwalające świadomie stosować AI w całym cyklu wytwarzania oprogramowania — od analizy po produkcję.',
  ctaPrimary: {
    label: 'Dołącz do listy oczekujących',
    href: 'https://10xdevs.pl?utm_source=przeprogramowani_website',
  },
  ctaSecondary: {
    label: 'Poznaj wszystkie kursy',
    href: '#kursy',
  },
  stats: [
    { value: '8 100+', label: 'Absolwentów' },
    { value: '5 / 5', label: 'Średnia ocena' },
    { value: '5 + 1 tyg.', label: 'Praktyczny program' },
  ],
  pillars: [
    {
      code: '01',
      title: '10xWorkflow & AI-Native SDLC',
      detail: 'Świadoma praca z agentami na dużych repozytoriach, realnych API i złożonych funkcjach.',
    },
    {
      code: '02',
      title: 'Claude Code, Cursor, Codex & Skill Chains',
      detail: 'Konfiguracja środowiska, reguł projektu i własnych łańcuchów skilli z 10xCLI.',
    },
    {
      code: '03',
      title: 'Projekt końcowy i certyfikat',
      detail: 'Realna produkcyjna aplikacja zbudowana pod okiem doświadczonych inżynierów.',
    },
  ],
  testimonials: [
    {
      quote:
        'Nauczyłem się konfigurować środowisko tak, żeby AI pracowało dla mnie, a nie na odwrót.',
      author: 'Mariusz Szustka',
      role: 'Senior SysOps Engineer, PSE Innowacje',
    },
    {
      quote:
        '10xDevs to takie mięcho, które można wziąć i na dzień dobry w pracy rzeczywiście poczujesz różnicę.',
      author: 'Kacper Kustra',
      role: 'Software Engineer',
    },
  ],
} as const;

export const COURSES: Course[] = [
  {
    id: 'opanuj-frontend',
    index: '01',
    badge: 'Frontend · AI Edition',
    title: 'Opanuj Frontend: AI Edition',
    subtitle: 'Zostań nowoczesnym i kompletnym frontend developerem',
    description:
      'Intensywne 10-tygodniowe szkolenie obejmujące 5 obszernych modułów: nowoczesną architekturę aplikacji webowych, testowanie frontendu, procesy CI/CD, tworzenie reużywalnych bibliotek i inner source oraz pracę w dużej skali.',
    highlights: [
      'Zarządzanie stanem, przepływem danych i optymalizacja wydajności',
      'Testy jednostkowe, integracyjne i E2E oraz bezpieczeństwo API',
      'CI/CD w oparciu o GitHub Actions, monitoring i wdrożenia',
      'Mikrofrontendy, design systemy i praktyki pracy w skali enterprise',
    ],
    metrics: [
      { label: 'Czas trwania', value: '10 tygodni' },
      { label: 'Moduły', value: '5 bloków' },
      { label: 'Absolwenci', value: '~400 devów' },
    ],
    techStack: ['Architektura', 'Testing', 'GitHub Actions', 'CI/CD', 'Design Systems', 'AI'],
    url: 'https://www.opanujfrontend.pl?utm_source=przeprogramowani_website',
    ctaLabel: 'Poznaj Opanuj Frontend',
    accent: 'cobalt',
    featured: true,
  },
  {
    id: 'opanuj-typescript',
    index: '02',
    badge: 'TypeScript 5 · React 19',
    title: 'Opanuj TypeScript',
    subtitle: 'Buduj niezawodne aplikacje produkcyjne z TS 5 i React 19',
    description:
      'Praktyczne szkolenie, które podniesie jakość Twoich projektów działających na produkcji i przyspieszy ich rozwój. Zamiast suchej teorii — ponad 40 realnych ćwiczeń z typowania generycznego, warunkowego i pracy z ekosystemem Reacta.',
    highlights: [
      'Praktyczne typy generyczne, warunkowe, mapowane i inferencja',
      'Wzorce typowania komponentów, hooków i zarządzania stanem w React 19',
      'Świadome decyzje o poziomie typowania: balans bezpieczeństwa i produktywności',
      'Ponad 40 ćwiczeń opartych na 10+ latach produkcyjnego doświadczenia',
    ],
    metrics: [
      { label: 'Wersje', value: 'TS 5 + React 19' },
      { label: 'Praktyka', value: '40+ ćwiczeń' },
      { label: 'Uczestnicy', value: '120+ devów' },
    ],
    techStack: ['TypeScript 5', 'React 19', 'Generyki', 'Inferencja', 'Produkcja'],
    url: 'https://www.opanujtypescript.pl?utm_source=przeprogramowani_website',
    ctaLabel: 'Poznaj Opanuj TypeScript',
    accent: 'sky',
    featured: true,
  },
  {
    id: 'opanuj-ai',
    index: '03',
    badge: 'Generative AI · Ekosystem',
    title: 'Opanuj AI',
    subtitle: 'Warsztaty, podcast, blog i darmowe e-booki o LLM w IT',
    description:
      'Centrum praktycznej wiedzy o sztucznej inteligencji dla inżynierów oprogramowania. Zdobądź sprawdzone nawyki pracy z modelami językowymi, testuj narzędzia w oparciu o dane z 10xBench.ai i wdrażaj AI w codziennej pracy zespołowej.',
    highlights: [
      'Praktyczne materiały i przewodniki bez marketingowego szumu',
      '10xBench.ai — otwarty benchmark modeli AI na realnych zadaniach kodu',
      '10xCLI — skille, prompty i reguły prosto w Twoim terminalu',
    ],
    metrics: [
      { label: 'Podcast', value: '4 000+ słuchaczy' },
      { label: 'Open Source', value: '10xCLI & Bench' },
      { label: 'Format', value: 'Audio + E-booki' },
    ],
    techStack: ['LLM', 'Agenci AI', '10xBench.ai', '10xCLI', 'Prompt Engineering'],
    url: 'https://opanuj.ai?utm_source=przeprogramowani_website',
    ctaLabel: 'Odkryj Opanuj AI',
    accent: 'emerald',
    featured: false,
  },
];
