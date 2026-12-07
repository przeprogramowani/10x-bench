export const SITE = {
  name: 'Przeprogramowani',
  domain: 'przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Przeprogramowani to kursy, podcasty i treści dla programistów, którzy patrzą szerzej: na architekturę, biznes, ludzi i siebie. Twórcy 10xDevs, Opanuj Frontend i Opanuj TypeScript.',
  url: 'https://przeprogramowani.pl',
  email: 'kontakt@przeprogramowani.pl',
  newsletterUrl: 'https://przeprogramowani.substack.com',
  yearsOnMarket: 7,
};

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV: NavLink[] = [
  { label: 'Start', href: '/' },
  { label: 'Kursy', href: '/kursy' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
  { label: 'O nas', href: '/o-nas' },
];

export const SOCIALS = [
  { name: 'YouTube', href: 'https://www.youtube.com/c/przeprogramowani', icon: 'youtube' },
  { name: 'Instagram', href: 'https://www.instagram.com/przeprogramowani', icon: 'instagram' },
  { name: 'Facebook', href: 'https://www.facebook.com/przeprogramowani', icon: 'facebook' },
  { name: 'GitHub', href: 'https://github.com/przeprogramowani', icon: 'github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/przeprogramowani', icon: 'linkedin' },
] as const;

export const BRANDS = [
  'Huuuge Games',
  'SmartRecruiters',
  'Future Processing',
  'Callstack',
  'Autodesk',
  'edrone',
  'Xfive',
  'Euvic',
  'Nutridome',
  'Strabag',
];

export const LINKS = {
  tenXDevs: 'https://10xdevs.pl',
  opanujFrontend: 'https://www.opanujfrontend.pl',
  opanujTypeScript: 'https://www.opanujtypescript.pl',
  opanujAI: 'https://opanuj.ai',
  tenXBench: 'https://10xbench.ai',
  youtubeChannel: 'https://www.youtube.com/c/przeprogramowani',
  youtubeSubscribe: 'https://www.youtube.com/c/przeprogramowani?sub_confirmation=1',
  blog: 'https://przeprogramowani.pl/artykuly',
};