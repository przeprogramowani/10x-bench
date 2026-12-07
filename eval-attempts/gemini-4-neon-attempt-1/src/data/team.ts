export interface Founder {
  name: string;
  role: string;
  image: string;
  bio: string;
  highlights: string[];
  linkedin: string;
}

export const FOUNDERS: Founder[] = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    image: '/images/founders/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Lead Engineer i Engineering Manager z doświadczeniem zdobytym m.in. w DAZN i Cabify. Full-stack developer (.NET/C#, Java, Node.js, Angular, TypeScript), prelegent na 4Developers, ReactiveConf i InfoShare oraz kontrybutor Open Source (CursorLens, openapi-typescript).',
    highlights: [
      'Lead Engineer & Manager (DAZN, Cabify)',
      'Prelegent 4Developers, ReactiveConf, InfoShare',
      'Open Source: CursorLens, openapi-typescript',
    ],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    image: '/images/founders/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem komercyjnym. Entuzjasta neurobiologii, projektujący materiały edukacyjne w oparciu o badania nad efektywnym uczeniem się. Twórca „Opanuj AI Podcast” — najpopularniejszego technicznego podcastu o LLM w Polsce. Specjalista TypeScript, React i Node.js.',
    highlights: [
      'Frontend Platform Lead w SmartRecruiters',
      'Twórca Opanuj AI Podcast (4 000+ słuchaczy)',
      'Specjalista TypeScript, React, Node.js i LLM',
    ],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
  },
];

export const VALUES = [
  {
    index: '01',
    title: 'Inżynieria ponad hype',
    description:
      'Szybkie dema wyglądają dobrze w social mediach, ale na produkcji liczy się architektura, proces, testy i utrzymywalność. Pokazujemy to, co naprawdę działa na dużych repozytoriach.',
  },
  {
    index: '02',
    title: 'Szersze spojrzenie',
    description:
      'Najlepsi programiści rozumieją nie tylko składnię języka, ale też domenę biznesową, architekturę systemu, współpracę w zespole oraz własny rozwój i odporność na wypalenie.',
  },
  {
    index: '03',
    title: 'Nauka oparta na praktyce i danych',
    description:
      'Projektujemy kursy w oparciu o badania nad uczeniem się, ćwiczenia na realnym kodzie oraz otwarte narzędzia pomiarowe takie jak 10xBench.ai i 10xCLI.',
  },
] as const;

export const TIMELINE = [
  {
    year: '2017',
    title: 'Początek Przeprogramowanych',
    description:
      'Start projektu z misją dzielenia się szerszym spojrzeniem na programowanie — pierwsze artykuły, filmy na YouTube i budowa społeczności ambitnych devów.',
  },
  {
    year: '2020–2023',
    title: 'Podcast, Opanuj JavaScript i Opanuj Frontend',
    description:
      'Rozwój podcastu Przeprogramowani ft. Gość oraz flagowych programów szkoleniowych, które przeszło ponad 1 500 programistów frontendowych i full-stack.',
  },
  {
    year: '2024',
    title: 'Opanuj AI, Opanuj TypeScript i AI Edition',
    description:
      'Premiera Opanuj.AI Podcast, kursu Opanuj TypeScript (TS 5 + React 19) oraz odświeżonego programu Opanuj Frontend: AI Edition.',
  },
  {
    year: '2025–2026',
    title: 'Era 10xDevs, 10xBench.ai i 10xCLI',
    description:
      'Ponad 8 100 absolwentów programu 10xDevs (AI-Native Software Engineering) oraz uruchomienie otwartego ekosystemu narzędzi 10xBench.ai i 10xCLI.',
  },
] as const;
