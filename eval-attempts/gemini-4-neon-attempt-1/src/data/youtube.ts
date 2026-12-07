export type VideoCategory = 'Wszystkie' | 'Agenci AI' | '10xDevs' | 'Kariera i Branża' | 'UI & Engineering';

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  publishedLabel: string;
  views: string;
  category: Exclude<VideoCategory, 'Wszystkie'>;
  description: string;
  featured?: boolean;
}

export const YOUTUBE_CHANNEL = {
  handle: '@Przeprogramowani',
  channelId: 'UCb2Y3vMeD6N4WDt5Acw7Arw',
  url: 'https://www.youtube.com/@Przeprogramowani',
  videosUrl: 'https://www.youtube.com/@Przeprogramowani/videos',
  tagline: 'Inżynieria oprogramowania, agenci AI, nowoczesny frontend i kulisy 10xDevs',
} as const;

export const YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains – raport i wnioski po konferencji Air Day Poland 2026',
    publishedAt: '2026-12-05',
    publishedLabel: '5 gru 2026',
    views: '6,1 tys.',
    category: 'Kariera i Branża',
    description:
      'Czy JetBrains odzyska pozycję w epoce agentów AI? Analizujemy kierunek JetBrains Air, fabryk oprogramowania i governance po konferencji Air Day Poland 2026.',
    featured: true,
  },
  {
    id: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI – interfejs użytkownika',
    publishedAt: '2026-11-25',
    publishedLabel: '25 lis 2026',
    views: '1,8 tys.',
    category: 'UI & Engineering',
    description:
      'Gdzie AI jeszcze nie dowozi? Marcin Czarkowski analizuje, dlaczego dobry, unikalny i spójny z design systemem interfejs użytkownika nadal wymaga inżynierskiego wyczucia.',
  },
  {
    id: 'ZCP_hpvwndE',
    title: 'Czego brakuje programiście zakochanemu w AI?',
    publishedAt: '2026-11-23',
    publishedLabel: '23 lis 2026',
    views: '1,7 tys.',
    category: 'Kariera i Branża',
    description:
      'Czy przegięliśmy z adopcją AI? Piotr Nabielec (Productivity by Heart) wyjaśnia, jak narzędzia AI uwypuklają problem z odpuszczaniem i wyznaczaniem granic w pracy.',
  },
  {
    id: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie – jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    publishedAt: '2026-11-20',
    publishedLabel: '20 lis 2026',
    views: '3,1 tys.',
    category: 'Kariera i Branża',
    description:
      'Pełny wywiad z Infoshare Katowice 2026 z Piotrem Nabielcem o organizacji pracy, energii i dobrostanie programistów w środowisku napędzanym przez AI.',
  },
  {
    id: 'PMdfO1_T0Co',
    title: 'Tego AI nie potrafi w 2026 (Infoshare Katowice 2026)',
    publishedAt: '2026-11-20',
    publishedLabel: '20 lis 2026',
    views: '608',
    category: 'Agenci AI',
    description:
      'Mimo szybkiego postępu modeli językowych, na kilku kluczowych polach inżynierskich technologia wciąż ma konkretne ograniczenia. Konkretne obserwacje z 2026 roku.',
  },
  {
    id: 'ANeMTAvDlxs',
    title: 'herdr – opanuj stado agentów AI: Claude Code, Codex i Cursor w jednym workflow',
    publishedAt: '2026-11-04',
    publishedLabel: '4 lis 2026',
    views: '13,3 tys.',
    category: '10xDevs',
    description:
      'Jeden agent AI potrafi mocno przyspieszyć pracę. A co, jeśli zamiast jednego uruchomisz cały zespół? Fragment programu 10xDevs o orkiestracji Claude Code, Codex i Cursor.',
    featured: true,
  },
  {
    id: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią Twoją pracę',
    publishedAt: '2026-10-26',
    publishedLabel: '26 paź 2026',
    views: '19,0 tys.',
    category: 'Agenci AI',
    description:
      'Wdrażacie agentów AI w zespole, ale toniecie w konfliktach na merge’u i kolejkach do Code Review? Problem rzadko leży w promptach — leży w procesie pracy z repozytorium.',
    featured: true,
  },
  {
    id: 'Qc7lAZeNXt8',
    title: 'Jak testować AI i ufać wynikom benchmarków?',
    publishedAt: '2026-10-12',
    publishedLabel: '12 paź 2026',
    views: '1,7 tys.',
    category: 'Agenci AI',
    description:
      'Dlaczego publiczne rankingi modeli często mijają się z realną pracą nad kodem i jak budować powtarzalne ewaluacje na zadaniach z własnego projektu.',
  },
  {
    id: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI – wprowadź porządek do projektowego chaosu | 10xDevs',
    publishedAt: '2026-09-14',
    publishedLabel: '14 wrz 2026',
    views: '4,6 tys.',
    category: '10xDevs',
    description:
      'Agent AI nie musi ograniczać się wyłącznie do pisania TypeScriptu — może wspierać modelowanie domeny, dokumentację, wymagania i architekturę już na etapie Event Stormingu.',
  },
  {
    id: 'kvvQ-W66VHM',
    title: 'Chmurowe AI to koniec lokalnego developmentu? | 10xDevs Demo Day',
    publishedAt: '2026-09-13',
    publishedLabel: '13 wrz 2026',
    views: '3,8 tys.',
    category: '10xDevs',
    description:
      'Dyskusja z 10xDevs Demo Day o roli środowisk chmurowych, zdalnych agentów kodujących i przyszłości lokalnego IDE w codziennej pracy dewelopera.',
  },
  {
    id: '8cHXeQN2tQw',
    title: 'AI w dużych firmach VS social media | 10xDevs Demo Day',
    publishedAt: '2026-09-12',
    publishedLabel: '12 wrz 2026',
    views: '2,6 tys.',
    category: 'UI & Engineering',
    description:
      'Czym różni się wdrażanie AI i współdzielonych rejestrów artefaktów (Shared AI-Registry) w realnych organizacjach od efektownych demonstracji w mediach społecznościowych.',
  },
  {
    id: 'rRM4pXF_4yw',
    title: 'Programowanie kiedyś vs dziś',
    publishedAt: '2026-09-29',
    publishedLabel: '29 wrz 2026',
    views: '5,8 tys.',
    category: 'UI & Engineering',
    description:
      'Krótkie, trafne spojrzenie na ewolucję codziennego warsztatu programisty na przestrzeni ostatnich lat — od ręcznego boilerplate’u po pracę z modelami AI.',
  },
];

export function getYouTubeThumb(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeMaxThumb(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

export function getYouTubeWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
