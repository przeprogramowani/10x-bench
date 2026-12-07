export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  facts: string[];
  linkedin: string;
}

export const TEAM: TeamMember[] = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    image: '/img/profiles/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Łączy kompetencje techniczne z myśleniem produktowym. Współtwórca 10xDevs i 10xBench.',
    facts: [
      'Lead Engineer i Manager w DAZN i Cabify',
      'Full-stack developer: .NET/C#, Java, Node.js, Angular, TypeScript',
      'Prelegent na 4Developers, ReactiveConf i InfoShare',
      'Kontrybutor Open Source (CursorLens, openapi-typescript)',
    ],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    image: '/img/profiles/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem. Praktyk generatywnej AI, który na co dzień łączy narzędzia AI z wytwarzaniem aplikacji webowych.',
    facts: [
      'Entuzjasta neurobiologii — tworzy materiały w oparciu o badania nad uczeniem się',
      'Twórca Opanuj.AI Podcast — najpopularniejszego technicznego podcastu o LLM w Polsce',
      'Specjalista TypeScript, React, Node.js',
      'Współtwórca 10xDevs, przeszkolił setki programistów',
    ],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
  },
];

export const VALUES = [
  {
    title: 'Szerzej niż kod',
    description:
      'Najlepsi programiści patrzą szerzej — na architekturę, na biznes, na ludzi i na siebie. Nasze treści łączą technologię z rozwojem osobistym.',
    icon: 'telescope',
  },
  {
    title: 'Praktyka ponad teorię',
    description:
      'Kursy i materiały oparte na realnych projektach produkcyjnych i badaniach nad uczeniem się. Uczymy tego, co sami stosujemy na co dzień.',
    icon: 'hammer',
  },
  {
    title: 'Świadome AI',
    description:
      'AI to dźwignia, nie autopilot. Pokazujemy, jak świadomie stosować Generative AI w całym cyklu wytwarzania oprogramowania.',
    icon: 'spark',
  },
];