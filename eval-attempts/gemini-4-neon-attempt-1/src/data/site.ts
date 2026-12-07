export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  name: 'Przeprogramowani',
  domain: 'przeprogramowani.pl',
  url: 'https://przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Nowoczesna edukacja technologiczna dla ambitnych programistów. Program 10xDevs, kursy Opanuj Frontend i Opanuj TypeScript, podcasty oraz kanał YouTube.',
  email: 'kontakt@przeprogramowani.pl',
  foundingYear: 2017,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Kursy', href: '/#kursy' },
  { label: 'O nas', href: '/o-nas' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
];

export const SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/@Przeprogramowani',
  spotifyMain: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
  spotifyOpanujAI: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
  applePodcasts: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
  substack: 'https://przeprogramowani.substack.com',
  github: 'https://github.com/przeprogramowani',
  facebook: 'https://www.facebook.com/przeprogramowani',
  instagram: 'https://www.instagram.com/przeprogramowani',
  tenXDevs: 'https://10xdevs.pl?utm_source=przeprogramowani_website',
  opanujFrontend: 'https://www.opanujfrontend.pl?utm_source=przeprogramowani_website',
  opanujTypeScript: 'https://www.opanujtypescript.pl?utm_source=przeprogramowani_website',
  opanujAI: 'https://opanuj.ai?utm_source=przeprogramowani_website',
  tenXBench: 'https://10xbench.ai',
  tenXCli: 'https://github.com/przeprogramowani/10x-cli',
} as const;

export const TRUSTED_COMPANIES = [
  'Autodesk',
  'SmartRecruiters',
  'Callstack',
  'Huuuge Games',
  'Future Processing',
  'Euvic',
  'Strabag',
  'Xfive',
  'edrone',
  'Nutridome',
] as const;

export const KEY_METRICS = [
  { value: '8 100+', label: 'absolwentów programu 10xDevs' },
  { value: '9+ lat', label: 'na rynku edukacji technologicznej' },
  { value: '7 800+', label: 'stałych słuchaczy obu podcastów' },
  { value: '5 / 5', label: 'średnia ocena flagowych programów' },
] as const;
