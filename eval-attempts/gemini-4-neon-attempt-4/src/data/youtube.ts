export type VideoCategory = 'agenci' | 'ai-w-it' | '10xdevs' | 'kariera';

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  dateFormatted: string;
  views: string;
  category: VideoCategory;
  categoryLabel: string;
  description: string;
  featured?: boolean;
}

export const YOUTUBE_CHANNEL = {
  handle: '@Przeprogramowani',
  channelId: 'UCb2Y3vMeD6N4WDt5Acw7Arw',
  url: 'https://www.youtube.com/c/przeprogramowani',
  videosUrl: 'https://www.youtube.com/c/przeprogramowani/videos',
  tagline: 'Konkretna wiedza o AI-Native Engineering, agentach, frontendzie i rozwoju kariery w IT.',
} as const;

export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains — raport i wnioski po konferencji Air Day Poland 2026',
    publishedAt: '2026-12-05',
    dateFormatted: '5 grudnia 2026',
    views: '6,1 tys.',
    category: 'ai-w-it',
    categoryLabel: 'AI w IT',
    description:
      'Czy JetBrains odzyska pozycję w epoce agentów AI? Omawiamy JetBrains Air, fabryki oprogramowania, governance oraz nasze najważniejsze wnioski prosto po Air Day Poland 2026.',
    featured: true,
  },
  {
    id: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI — interfejs użytkownika',
    publishedAt: '2026-11-25',
    dateFormatted: '25 listopada 2026',
    views: '1,8 tys.',
    category: 'ai-w-it',
    categoryLabel: 'AI w IT',
    description:
      'Gdzie AI wciąż nie dowozi? Marcin Czarkowski analizuje, dlaczego projektowanie dopracowanego, unikalnego interfejsu użytkownika nadal wymaga wyczucia i rzemiosła frontend developera.',
  },
  {
    id: 'ZCP_hpvwndE',
    title: 'Czego brakuje programiście zakochanemu w AI?',
    publishedAt: '2026-11-23',
    dateFormatted: '23 listopada 2026',
    views: '1,7 tys.',
    category: 'kariera',
    categoryLabel: 'Kariera & Produktywność',
    description:
      'Czy przegięliśmy z adopcją narzędzi AI? Piotr Nabielec (Productivity by Heart) pokazuje, jak technologia wzmacnia nasze stare nawyki i dlaczego umiejętność odpuszczania jest kluczowa.',
  },
  {
    id: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie — jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    publishedAt: '2026-11-20',
    dateFormatted: '20 listopada 2026',
    views: '3,1 tys.',
    category: 'kariera',
    categoryLabel: 'Kariera & Produktywność',
    description:
      'Pełny wywiad nagrany podczas Infoshare Katowice 2026 o dobrostanie psychicznym, presji ciągłego nadążania za AI oraz zdrowych nawykach pracy programistów.',
  },
  {
    id: 'ANeMTAvDlxs',
    title: 'herdr — opanuj stado agentów AI: Claude Code, Codex i Cursor w jednym workflow',
    publishedAt: '2026-11-04',
    dateFormatted: '4 listopada 2026',
    views: '13,3 tys.',
    category: 'agenci',
    categoryLabel: 'Agenci & Workflow',
    description:
      'Fragment 10xDevs: jak zamiast jednego agenta AI efektywnie zarządzać całym stadem (Claude Code, Codex, Cursor Agent) w spójnym, powtarzalnym środowisku pracy.',
  },
  {
    id: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią Twoją pracę',
    publishedAt: '2026-10-26',
    dateFormatted: '26 października 2026',
    views: '19 tys.',
    category: 'agenci',
    categoryLabel: 'Agenci & Workflow',
    description:
      'Wdrażasz agentów AI w zespole i zamiast przyspieszenia toniecie w konfliktach merge i kolejkach do Code Review? Pokazujemy, gdzie leży prawdziwe wąskie gardło procesu.',
  },
  {
    id: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI — wprowadź porządek do projektowego chaosu | 10xDevs',
    publishedAt: '2026-09-14',
    dateFormatted: '14 września 2026',
    views: '4,6 tys.',
    category: '10xdevs',
    categoryLabel: '10xDevs',
    description:
      'Agent AI potrafi pracować z Tobą nie tylko na kodzie TypeScript, ale również na dokumentacji, wymaganiach biznesowych i mapowaniu domeny podczas Event Stormingu.',
  },
  {
    id: 'kvvQ-W66VHM',
    title: 'Chmurowe AI to koniec lokalnego developmentu? | 10xDevs Demo Day',
    publishedAt: '2026-09-13',
    dateFormatted: '13 września 2026',
    views: '3,8 tys.',
    category: '10xdevs',
    categoryLabel: '10xDevs',
    description:
      'Dyskusja z 10xDevs Demo Day o roli środowisk chmurowych, zdalnych agentów i tego, jak zmienia się lokalny warsztat programisty.',
  },
  {
    id: '8cHXeQN2tQw',
    title: 'AI w dużych firmach VS social media | 10xDevs Demo Day',
    publishedAt: '2026-09-12',
    dateFormatted: '12 września 2026',
    views: '2,6 tys.',
    category: '10xdevs',
    categoryLabel: '10xDevs',
    description:
      'Shared AI-Registry i realia wdrażania narzędzi AI w dużych organizacjach w kontraście do tego, co widzimy codziennie w mediach społecznościowych.',
  },
  {
    id: 'PMdfO1_T0Co',
    title: 'Tego AI nie potrafi w 2026 (Infoshare Katowice 2026)',
    publishedAt: '2026-11-20',
    dateFormatted: '20 listopada 2026',
    views: '608',
    category: 'ai-w-it',
    categoryLabel: 'AI w IT',
    description:
      'Krótka, rzeczowa analiza obszarów, w których współczesne modele AI nadal napotykają twarde ograniczenia i wymagają doświadczonego inżyniera.',
  },
];

export function getYouTubeThumb(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
