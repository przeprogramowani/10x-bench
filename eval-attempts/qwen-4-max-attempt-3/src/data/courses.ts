export interface Course {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  stats: { value: string; label: string }[];
  featured?: boolean;
}

export const COURSES: Course[] = [
  {
    slug: '10xdevs',
    name: '10xDevs',
    badge: 'Flagowy program',
    tagline: 'AI-Native Software Engineering',
    description:
      'Nowe oblicze programowania z wykorzystaniem Generatywnego AI. Techniki i narzędzia pozwalające świadomie stosować AI w całym cyklu wytwarzania oprogramowania — od wymagań, przez implementację, aż po utrzymanie na produkcji.',
    url: 'https://10xdevs.pl',
    image: '/img/courses/10xdevs-hero.webp',
    imageAlt: '10xDevs: AI-Native Software Engineering — prowadzący kursu',
    highlights: [
      'AI w całym cyklu SDLC: research, planowanie, implementacja, jakość i utrzymanie',
      'Praca z agentami AI (Claude Code, Codex, Cursor) na realnych projektach',
      'AI-Native Teamwork: nowe kontrakty i procesy w zespołach wspieranych przez AI',
      'Darmowy 10xFoundations jako przygotowanie do programu',
    ],
    stats: [
      { value: '8100+', label: 'programistów w programie' },
      { value: '5', label: 'tygodni intensywnej nauki' },
      { value: '4', label: 'edycje programu' },
    ],
    featured: true,
  },
  {
    slug: 'opanuj-frontend',
    name: 'Opanuj Frontend: AI Edition',
    badge: 'Frontend',
    tagline: 'Zostań nowoczesnym frontend developerem',
    description:
      'Pięć obszernych modułów o frontendzie, testowaniu, CI/CD, open source i architekturze aplikacji webowych. Program, który łączy solidne rzemiosło z nowoczesnym workflow wspieranym przez AI.',
    url: 'https://www.opanujfrontend.pl',
    image: '/img/courses/ofe.jpg',
    imageAlt: 'Opanuj Frontend: AI Edition — baner kursu',
    highlights: [
      '5 modułów: frontend, testowanie, CI/CD, open source, architektura',
      'Nowoczesny workflow z narzędziami AI',
      'Praktyczne projekty i code review',
      'Cztery edycje i prawie 400 absolwentów',
    ],
    stats: [
      { value: '5', label: 'obszernych modułów' },
      { value: '~400', label: 'absolwentów' },
      { value: '4', label: 'edycje' },
    ],
  },
  {
    slug: 'opanuj-typescript',
    name: 'Opanuj TypeScript',
    badge: 'TypeScript',
    tagline: 'Jakość projektów, które działają na produkcji',
    description:
      'Szkolenie, które podniesie jakość Twoich projektów działających na produkcji i ułatwi ich rozwój. Pracujemy z najnowszymi wersjami TypeScript 5 i React 19 — bez teorii oderwanej od codzienności.',
    url: 'https://www.opanujtypescript.pl',
    image: '/img/courses/ots.jpg',
    imageAlt: 'Opanuj TypeScript — baner kursu',
    highlights: [
      'TypeScript 5 i React 19 w praktyce',
      'Typy, które realnie chronią kod na produkcji',
      'Wzorce ułatwiające rozwój i utrzymanie projektów',
      'Materiały oparte na badaniach nad uczeniem się',
    ],
    stats: [
      { value: 'TS 5', label: 'najnowsza wersja' },
      { value: 'React 19', label: 'w praktyce' },
      { value: '100%', label: 'praktyki' },
    ],
  },
];

export const featuredCourse = COURSES.find((c) => c.featured)!;
export const standardCourses = COURSES.filter((c) => !c.featured);