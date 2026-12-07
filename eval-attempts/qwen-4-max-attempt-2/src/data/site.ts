export const SITE = {
  name: 'Przeprogramowani',
  domain: 'przeprogramowani.pl',
  url: 'https://przeprogramowani.pl',
  tagline: 'Szersze spojrzenie na programowanie',
  description:
    'Edukacja technologiczna w epoce AI. Kursy 10xDevs, Opanuj Frontend i Opanuj TypeScript, podcasty, YouTube i newsletter dla programistów, którzy patrzą szerzej.',
  email: 'kontakt@przeprogramowani.pl',
  foundedYear: 2019,
};

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'O nas', href: '/o-nas' },
  { label: 'Kursy', href: '/#kursy' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'YouTube', href: '/youtube' },
  { label: 'Newsletter', href: '/#newsletter' },
];

export const SOCIALS = {
  youtube: 'https://www.youtube.com/c/przeprogramowani',
  facebook: 'https://facebook.com/przeprogramowani',
  instagram: 'https://instagram.com/przeprogramowani',
  linkedin: 'https://www.linkedin.com/company/przeprogramowani/',
  newsletter: 'https://przeprogramowani.substack.com',
};

export const BRANDS = [
  'Huuuge Games',
  'SmartRecruiters',
  'Future Processing',
  'Callstack',
  'edrone',
  'Xfive',
  'Euvic',
  'Strabag',
  'Autodesk',
  'Nutridome',
];