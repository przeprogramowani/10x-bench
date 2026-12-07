export interface TenXModule {
  id: string;
  code: string;
  name: string;
  tagline: string;
  summary: string;
  command: string;
  outputLines: string[];
  tools: string[];
}

export interface CourseItem {
  id: string;
  category: string;
  accent: 'rose' | 'sky' | 'emerald';
  title: string;
  subtitle: string;
  description: string;
  stats: string;
  url: string;
  ctaLabel: string;
  highlights: string[];
  audience: string;
  featured?: boolean;
}

export const TENX_HERO_MODULES: TenXModule[] = [
  {
    id: 'm1',
    code: 'M1',
    name: 'Fundament',
    tagline: 'Środowisko i reguły dla agentów AI',
    summary:
      'Konfigurujesz projekt, kontekst i reguły zespołu tak, aby Claude Code, Cursor i Codex rozumiały architekturę repozytorium od pierwszego zadania.',
    command: '$ 10x get m1l1 --target claude',
    outputLines: [
      '✓ Zsynchronizowano CLAUDE.md i reguły architektury',
      '✓ Skonfigurowano strukturę .claude/skills oraz komendy projektu',
      '✓ Gotowe środowisko AI-Native dla repozytorium',
    ],
    tools: ['Claude Code', 'Cursor', 'Codex CLI', '10xRules.ai'],
  },
  {
    id: 'm2',
    code: 'M2',
    name: '10xWorkflow',
    tagline: 'Core Skills Chain od researchu do review',
    summary:
      'Przechodzisz od luźnego promptowania do powtarzalnego łańcucha umiejętności (CSC) — od analizy wymagań i planowania aż po zweryfikowany Pull Request.',
    command: '$ 10x run skill-chain --spec feature-checkout.md',
    outputLines: [
      '→ [1/4] Research kontekstu domeny i istniejących kontraktów',
      '→ [2/4] Plan implementacji z weryfikacją ryzyk i edge-case’ów',
      '✓ [4/4] Implementacja + self-review gotowe do akceptacji',
    ],
    tools: ['Core Skills Chain', 'Plan & Verify', 'Agent Workflows'],
  },
  {
    id: 'm3',
    code: 'M3',
    name: 'Jakość',
    tagline: 'Testy i bramki jakości sterowane ryzykiem',
    summary:
      'Projektujesz strategię testów automatycznych, statycznej analizy i przeglądów kodu, dzięki którym większe tempo generowania kodu nie obniża stabilności produkcji.',
    command: '$ 10x verify --risk-driven --coverage',
    outputLines: [
      '✓ Wykryto 3 ścieżki krytyczne dla płatności i autoryzacji',
      '✓ Wygenerowano i uruchomiono testy integracyjne oraz E2E',
      '✓ Zero regresji — bramka jakości (Quality Gate) zaliczona',
    ],
    tools: ['Risk-Driven Testing', 'E2E & Vitest', 'Automated Review'],
  },
  {
    id: 'm4',
    code: 'M4',
    name: 'Legacy',
    tagline: 'Bezpieczna praca ze złożonym kodem',
    summary:
      'Opanowujesz techniki refaktoryzacji i dokumentowania dużych, wieloletnich systemów komercyjnych bez gubienia kontekstu biznesowego.',
    command: '$ 10x map-legacy ./src/billing --extract-contracts',
    outputLines: [
      '✓ Zmapowano 42 zależności modułu rozliczeń i testy charakteryzacyjne',
      '✓ Przygotowano bezpieczny plan migracji krok po kroku',
      '✓ Zachowano pełną kompatybilność kontraktów API',
    ],
    tools: ['Codebase Mapping', 'Characterization Tests', 'Safe Refactoring'],
  },
  {
    id: 'm5',
    code: 'M5',
    name: 'Teamwork',
    tagline: 'Skalowanie AI-Native w całym zespole',
    summary:
      'Wdrażasz współdzielony rejestr artefaktów AI, standardy pracy w zespołach i mierzalne kryteria wyboru modeli w oparciu o realne zadania (10xBench).',
    command: '$ 10x bench --repo ./app --compare-models',
    outputLines: [
      '✓ Współdzielony rejestr skilli opublikowany dla zespołu (14 devów)',
      '✓ Porównano jakość, koszt i czas wykonania na realnych ticketach',
      '✓ AI-Native SDLC wdrożone w procesie zespołowym',
    ],
    tools: ['Shared AI-Registry', '10xBench.ai', 'AI-Native SDLC'],
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'opanuj-frontend',
    category: 'Frontend & Architektura',
    accent: 'rose',
    title: 'Opanuj Frontend: AI Edition',
    subtitle: '5 obszernych modułów • 58 lekcji • Praktyka komercyjna',
    description:
      'Kompleksowy program dla developerów chcących budować skalowalne, nowoczesne aplikacje webowe — od wzorców architektonicznych i testowania, przez CI/CD i Open Source, po świadome wsparcie narzędziami AI.',
    stats: '4 edycje • blisko 400 absolwentów',
    url: 'https://opanujfrontend.pl',
    ctaLabel: 'Poznaj Opanuj Frontend',
    highlights: [
      'Moduł 1: Nowoczesny Frontend i projektowanie aplikacji',
      'Moduł 2: Testowanie jednostkowe, integracyjne i E2E',
      'Moduł 3: CI/CD, automatyzacja i dostarczanie na produkcję',
      'Moduł 4: Open Source i współpraca w projektach',
      'Moduł 5: Architektura aplikacji webowych i wsparcie AI',
    ],
    audience: 'Dla programistów znających podstawy JS/TS, celujących w rolę samodzielnego inżyniera frontend.',
    featured: true,
  },
  {
    id: 'opanuj-typescript',
    category: 'TypeScript 5 & React 19',
    accent: 'sky',
    title: 'Opanuj TypeScript',
    subtitle: 'Zaawansowane typowanie • Ścieżka TypeScript Frontend Pro',
    description:
      'Praktyczne szkolenie podnoszące jakość produkcyjnych projektów i ułatwiające ich długofalowy rozwój. Pracujemy z najnowszymi wersjami TypeScript 5 i React 19, rozbrajając złożone typy, generyki i architekturę.',
    stats: 'TypeScript 5 + React 19 • Praktyka produkcyjna',
    url: 'https://opanujtypescript.pl',
    ctaLabel: 'Poznaj Opanuj TypeScript',
    highlights: [
      'System typów, generyki, typy warunkowe i wnioskowanie',
      'Produkcyjna integracja TypeScript 5 z React 19 i ekosystemem',
      'Bezpieczne kontrakty API, walidacja i refaktoryzacja bez bólu',
      'Rozwiązywanie realnych problemów z projektów komercyjnych',
    ],
    audience: 'Dla developerów JS/TS (frontend i full-stack), którzy chcą pisać bezpieczniejszy i przewidywalny kod.',
    featured: true,
  },
  {
    id: 'opanuj-ai',
    category: 'Generative AI • Społeczność',
    accent: 'emerald',
    title: 'Opanuj AI',
    subtitle: 'Warsztaty, podcast, blog i darmowe e-booki',
    description:
      'Otwarta baza wiedzy i inicjatywa edukacyjna o praktycznym wdrażaniu sztucznej inteligencji i modeli LLM w codziennej pracy specjalistów IT — od warsztatów po najpopularniejszy techniczny podcast o AI w Polsce.',
    stats: '4 000+ słuchaczy podcastu • Darmowe materiały',
    url: 'https://opanuj.ai',
    ctaLabel: 'Odwiedź Opanuj.AI',
    highlights: [
      'Opanuj.AI Podcast z analizami i gośćmi z branży',
      'Praktyczne artykuły, przeglądy modeli i darmowe e-booki',
      'Warsztaty i realne case studies wdrożeń LLM',
    ],
    audience: 'Dla inżynierów, tech leadów i zespołów szukających merytorycznej wiedzy o AI bez hype’u.',
  },
];
