export interface Founder {
  name: string;
  role: string;
  photo: string;
  bio: string;
  highlights: string[];
  linkedin: string;
}

export const FOUNDERS: Founder[] = [
  {
    name: 'Przemek Smyrdek',
    role: 'Co-founder, Przeprogramowani',
    photo: '/img/przemek.webp',
    bio: 'Autor programów edukacyjnych, kursów i podcastów. Lead Engineer i Manager w DAZN i Cabify. Full-stack developer (.NET/C#, Java, Node.js, Angular, TypeScript). Prelegent na 4Developers, ReactiveConf i InfoShare. Kontrybutor Open Source (CursorLens, openapi-typescript).',
    highlights: ['Lead Engineer & Manager', 'DAZN / Cabify', 'Open Source', 'Prelegent konferencyjny'],
    linkedin: 'https://www.linkedin.com/in/psmyrdek/',
  },
  {
    name: 'Marcin Czarkowski',
    role: 'Co-founder, Przeprogramowani',
    photo: '/img/marcin.webp',
    bio: 'Lead techniczny Platformy Frontendowej w SmartRecruiters z ponad 10-letnim doświadczeniem. Entuzjasta neurobiologii, tworzący materiały edukacyjne w oparciu o badania nad uczeniem się. Twórca „Opanuj AI Podcast” — najpopularniejszego technicznego podcastu o LLM w Polsce. Specjalista TypeScript, React, Node.js.',
    highlights: ['Frontend Platform Lead', 'SmartRecruiters', 'Neuronauka w edukacji', 'Opanuj AI Podcast'],
    linkedin: 'https://www.linkedin.com/in/mkczarkowski/',
  },
];

export const MISSION = {
  heading: 'Łączymy świat programowania, biznesu i rozwoju',
  lead: 'Przeprogramowani to miejsce, w którym programowanie spotyka się z rozwojem osobistym. Wierzymy, że najlepsi programiści to ci, którzy patrzą szerzej — na architekturę, na biznes, na ludzi i na siebie.',
  body: 'Tworzymy treści, kursy i narzędzia, które pomagają programistom rozwijać się na wielu płaszczyznach. Od technicznych deep-dive\u2019ów po rozmowy o karierze i rozwoju. Zyskaj szersze spojrzenie na programowanie.',
};

export const VALUES = [
  {
    title: 'Szersze spojrzenie',
    description:
      'Technologia to nie tylko kod. Łączymy inżynierię z biznesem, komunikacją i rozwojem osobistym — tak, jak wygląda prawdziwa praca w IT.',
    icon: 'compass',
  },
  {
    title: 'Praktyka ponad teorię',
    description:
      'Każdy program opieramy na realnych projektach, zadaniach i code review. Uczymy tego, co sami stosujemy na produkcji w globalnych firmach.',
    icon: 'terminal',
  },
  {
    title: 'Rzetelność wobec AI',
    description:
      'Nie kolorujemy rzeczywistości. Pokazujemy realne możliwości i ograniczenia modeli — bez hype\u2019u, za to z procesem, który działa.',
    icon: 'scale',
  },
  {
    title: 'Społeczność',
    description:
      'Tysiące programistów uczą się razem z nami: na platformie, w podcastach i na wydarzeniach. Wspólna nauka i feedback napędzają rozwój.',
    icon: 'users',
  },
];

export const STATS = [
  { value: '7 lat', label: 'na rynku edukacji technologicznej' },
  { value: '8100+', label: 'absolwentów programu 10xDevs' },
  { value: '1500+', label: 'przeszkolonych devów (O:FE i O:JS)' },
  { value: '15 000+', label: 'programistów w społeczności' },
];