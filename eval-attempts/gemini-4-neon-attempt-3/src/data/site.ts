export interface Founder {
  name: string;
  role: string;
  image: string;
  bio: string;
  highlights: string[];
  stack: string[];
  linkedin: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export const SITE = {
  name: 'Przeprogramowani',
  domain: 'Przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Polska platforma edukacyjna dla ambitnych programistów. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty Opanuj.AI i Przeprogramowani ft. Gość oraz kanał YouTube.',
  email: 'kontakt@przeprogramowani.pl',
  foundedYear: 2017,
  links: {
    tenXDevs: 'https://10xdevs.pl',
    opanujFrontend: 'https://opanujfrontend.pl',
    opanujTypeScript: 'https://opanujtypescript.pl',
    opanujAI: 'https://opanuj.ai',
    newsletter: 'https://przeprogramowani.substack.com',
    youtube: 'https://www.youtube.com/c/przeprogramowani',
    youtubeSubscribe: 'https://www.youtube.com/c/przeprogramowani?sub_confirmation=1',
    spotifyOpanujAI: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    spotifyPrzeprogramowani: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
    applePodcasts: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
    rssOpanujAI: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
    rssPrzeprogramowani: 'https://anchor.fm/s/c72d808/podcast/rss',
    facebook: 'https://www.facebook.com/przeprogramowani',
    instagram: 'https://www.instagram.com/przeprogramowani',
    github: 'https://github.com/przeprogramowani',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Start', href: '/' },
  { label: 'Kursy', href: '/#kursy' },
  { label: 'O nas', href: '/o-nas' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
] as const;

export const HERO_STATS: StatItem[] = [
  {
    value: '8 100+',
    label: 'Absolwentów 10xDevs',
    detail: 'Największa społeczność AI-Native Engineering w Polsce',
  },
  {
    value: '7+ lat',
    label: 'Na rynku edukacji IT',
    detail: 'Od 2017 roku tworzymy programy dla inżynierów',
  },
  {
    value: '7 800+',
    label: 'Słuchaczy podcastów',
    detail: 'Opanuj.AI Podcast oraz Przeprogramowani ft. Gość',
  },
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    image: '/images/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Doświadczony Lead Engineer oraz Manager w międzynarodowych organizacjach produktowych, takich jak DAZN i Cabify. Pomaga zespołom i programistom łączyć architekturę oprogramowania z produktywnością ery AI.',
    highlights: [
      'Lead Engineer i Engineering Manager w DAZN oraz Cabify',
      'Prelegent konferencji 4Developers, ReactiveConf i InfoShare',
      'Kontrybutor Open Source (CursorLens, openapi-typescript, 10xCLI)',
      'Współautor 10xDevs, Opanuj Frontend i Opanuj TypeScript',
    ],
    stack: ['TypeScript', 'Node.js', 'Angular', '.NET / C#', 'Java', 'AI Agents'],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    image: '/images/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim stażem w branży IT. Pasjonat neurobiologii, projektujący materiały szkoleniowe w oparciu o badania nad efektywnym uczeniem się. Twórca najpopularniejszego technicznego podcastu o LLM w Polsce.',
    highlights: [
      'Lead techniczny Platformy Frontendowej w SmartRecruiters',
      'Twórca i prowadzący Opanuj.AI Podcast (4 000+ słuchaczy)',
      'Specjalista neurobiologii uczenia się i dydaktyki technicznej',
      'Współautor 10xDevs, Opanuj Frontend i Opanuj TypeScript',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'Frontend Architecture', 'LLM Engineering'],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
  },
];

export const PILLARS = [
  {
    code: '01',
    title: 'Szersze spojrzenie na kod',
    description:
      'Dobry inżynier widzi więcej niż pojedynczy plik. Łączymy architekturę, testy, CI/CD i utrzymanie systemów z realiami produktów komercyjnych.',
  },
  {
    code: '02',
    title: 'AI-Native Software Engineering',
    description:
      'Zamiast przypadkowych promptów uczymy powtarzalnych workflow, orkiestracji agentów AI i kontroli jakości w całym cyklu wytwarzania oprogramowania.',
  },
  {
    code: '03',
    title: 'Nauka oparta na praktyce',
    description:
      'Zero lania wody — konkretne moduły, zadania na realnym kodzie, sesje live i wsparcie aktywnej społeczności doświadczonych developerów.',
  },
  {
    code: '04',
    title: 'Biznes, ludzie i rozwój',
    description:
      'Rozmawiamy o dojrzewaniu zawodowym, współpracy w zespole, dobrostanie i świadomym budowaniu długofalowej kariery w branży IT.',
  },
] as const;

export const TRUSTED_COMPANIES = [
  'SmartRecruiters',
  'Callstack',
  'Future Processing',
  'Huuuge Games',
  'Autodesk',
  'Euvic',
  'Xfive',
  'edrone',
  'Strabag',
  'Nutridome',
] as const;

export const NEWSLETTER_FEATURES = [
  {
    count: '3',
    title: 'Rekomendacje techniczne',
    description: 'Najważniejsze narzędzia, biblioteki, artykuły i odkrycia z ekosystemu Web & AI.',
  },
  {
    count: '2',
    title: 'Rekomendacje rozwojowe',
    description: 'Książki, materiały o produktywności, komunikacji i budowaniu kariery w IT.',
  },
  {
    count: '1',
    title: 'Bonus niespodzianka',
    description: 'Unikalny materiał, prompt, checklista lub oferta specjalna od zespołu Przeprogramowani.',
  },
] as const;
