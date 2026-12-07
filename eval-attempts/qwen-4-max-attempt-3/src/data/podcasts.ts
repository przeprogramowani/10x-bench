export type ShowId = 'opanuj-ai' | 'ft-gosc';

export interface Episode {
  title: string;
  show: ShowId;
  /** ISO date; pusty string, gdy data nie jest znana */
  date: string;
  duration: string;
  description: string;
  url: string;
  cover: string;
}

export interface Show {
  id: ShowId;
  name: string;
  listeners: string;
  description: string;
  cover: string;
  platforms: { name: string; href: string }[];
}

export const SHOWS: Show[] = [
  {
    id: 'opanuj-ai',
    name: 'Opanuj.AI Podcast',
    listeners: 'Ponad 4000 słuchaczy',
    description:
      'Przemek i Marcin o modelach, narzędziach i pracy z AI. Cykliczne podsumowanie najważniejszych wydarzeń ze świata AI, rozmowy z praktykami i własne spojrzenie na zmiany w branży.',
    cover: '/img/podcast/opanuj-ai.jpg',
    platforms: [
      { name: 'Spotify', href: 'https://open.spotify.com/show/3D6LmchBdoqL2sWkQjvWOy' },
      { name: 'Apple Podcasts', href: 'https://podcasts.apple.com/pl/podcast/opanuj-ai-podcast/id1690353799' },
      { name: 'RSS', href: 'https://anchor.fm/s/e2cb03d0/podcast/rss' },
      { name: 'Wszystkie odcinki', href: 'https://opanuj.ai/podcast' },
    ],
  },
  {
    id: 'ft-gosc',
    name: 'Przeprogramowani ft. Gość',
    listeners: 'Ponad 3800 słuchaczy',
    description:
      'Rozmowy dla głodnych wiedzy. Goście z pierwszej linii branży IT: o karierze, architekturze, angielskim, dojrzewaniu zawodowym i technologii, która zmienia naszą pracę.',
    cover: '/img/podcast/ft-gosc.jpg',
    platforms: [
      { name: 'Spotify', href: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o' },
      { name: 'Apple Podcasts', href: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250' },
      { name: 'Wszystkie odcinki', href: 'https://podcasters.spotify.com/pod/show/przeprogramowani' },
    ],
  },
];

const OPANUJ_AI_COVER = '/img/podcast/opanuj-ai.jpg';
const FT_GOSC_COVER = '/img/podcast/ft-gosc.jpg';

/** Migawka najnowszych odcinków Opanuj.AI (stan na 7 grudnia 2026). */
export const OPANUJ_AI_SNAPSHOT: Episode[] = [
  {
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    show: 'opanuj-ai',
    date: '2026-11-25',
    duration: '00:20:55',
    description:
      'Wywiad z Piotrem Nabielcem, specjalistą produktywności i dobrostanu zawodowego. Jak korzystać z potencjału AI, nie ryzykując zawodowego wypalenia?',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
    cover: OPANUJ_AI_COVER,
  },
  {
    title: 'AI nie zastępuje myślenia o kodzie (na szczęście) | Opanuj.AI',
    show: 'opanuj-ai',
    date: '2026-11-13',
    duration: '00:52:42',
    description:
      'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z wizją bezobsługowego kodowania agentowego.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
    cover: OPANUJ_AI_COVER,
  },
  {
    title: 'Jak Pracują Zespoły AI-Native | Opanuj AI',
    show: 'opanuj-ai',
    date: '2026-10-30',
    duration: '01:01:21',
    description:
      'Co się dzieje z pracą programisty, kiedy kod powstaje szybciej, niż człowiek jest w stanie go przeczytać? Anthropic, Google i Imprint eksperymentują z nowymi sposobami organizacji pracy.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
    cover: OPANUJ_AI_COVER,
  },
  {
    title: 'Buduj z AI - dla siebie i w firmie | Gość: Mateusz Wróbel | Opanuj.AI',
    show: 'opanuj-ai',
    date: '2026-10-11',
    duration: '01:45:00',
    description:
      'Mateusz Wróbel (Senior Software Engineer w Trivago) o codziennej pracy programisty w epoce agentów — od ticketu aż do produkcji.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
    cover: OPANUJ_AI_COVER,
  },
  {
    title: 'Plan mode to przeszłość - planowanie wręcz przeciwnie (+ nowy cookie banner epoki AI) | Opanuj.AI',
    show: 'opanuj-ai',
    date: '2026-10-01',
    duration: '01:14:11',
    description:
      'Kiedy inżynierowie z Doliny Krzemowej zapowiadają koniec plan mode, my mówimy: planowanie nigdy nie było tak ważne.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Plan-mode-to-przeszo---planowanie-wrcz-przeciwnie--nowy-cookie-banner-epoki-AI--Opanuj-AI-e3pn4mj',
    cover: OPANUJ_AI_COVER,
  },
  {
    title: 'Kod nie jest już wąskim gardłem. Nadchodzi AI-Native SDLC | Opanuj.AI',
    show: 'opanuj-ai',
    date: '2026-09-03',
    duration: '01:32:30',
    description:
      'Co trzeba zmienić w software developmencie, kiedy napisanie kodu przestaje być najdroższą częścią procesu? Omawiamy AI-Native SDLC Playbook od Anthropic.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Kod-nie-jest-ju-wskim-gardem--Nadchodzi-AI-Native-SDLC--Opanuj-AI-e3o9hpt',
    cover: OPANUJ_AI_COVER,
  },
];

/** Migawka najnowszych odcinków Przeprogramowani ft. Gość (stan na 7 grudnia 2026). */
export const FT_GOSC_SNAPSHOT: Episode[] = [
  {
    title: 'Programista vs. Angielski: Od strachu do sukcesu, Wiktoria Sitko | Przeprogramowani ft. Gość',
    show: 'ft-gosc',
    date: '',
    duration: '00:33:45',
    description:
      'Największe bariery językowe programistów, dlaczego tradycyjne metody nauki zawodzą i jak skutecznie uczyć się angielskiego w IT.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
    cover: FT_GOSC_COVER,
  },
  {
    title: 'O dojrzewaniu zawodowym programisty, Wojciech Trawiński | Przeprogramowani ft. Gość',
    show: 'ft-gosc',
    date: '',
    duration: '00:45:56',
    description:
      'Wojciech Trawiński (Senior Software Engineer w XTB) o drodze od młodego entuzjasty do doświadczonego profesjonalisty.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
    cover: FT_GOSC_COVER,
  },
  {
    title: 'Architektura frontendu: Co naprawdę ma znaczenie? Tomasz Ducin | Przeprogramowani ft. Gość',
    show: 'ft-gosc',
    date: '',
    duration: '01:16:44',
    description:
      'Jak architektura wykracza poza konkretne narzędzia i koncentruje się na kluczowych decyzjach kształtujących charakterystykę systemu.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
    cover: FT_GOSC_COVER,
  },
  {
    title: 'Co nowego w TypeScript? Zmiany w języku i nasze plany konferencyjne (LIVE YT)',
    show: 'ft-gosc',
    date: '',
    duration: '01:36:34',
    description:
      'LIVE Q&A o nadchodzącym szkoleniu Opanuj TypeScript i o tym, gdzie będzie można przybić pionę w trakcie nadchodzących eventów.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Co-nowego-w-TypeScript--Zmiany-w-jzyku-i-nasze-plany-konferencyjne-LIVE-YT-e2nepgm',
    cover: FT_GOSC_COVER,
  },
  {
    title: 'No-code i Low-code - przyszłość tworzenia aplikacji? | Kamil Tarczyński - Przeprogramowani ft. Gość',
    show: 'ft-gosc',
    date: '',
    duration: '00:36:31',
    description:
      'Kamil Tarczyński, Co-founder i CTO agencji havenocode, o potencjale i wyzwaniach platform no-code i low-code.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/No-code-i-Low-code---przyszo-tworzenia-aplikacji---Kamil-Tarczyski---Przeprogramowani-ft--Go-e2kqhp6',
    cover: FT_GOSC_COVER,
  },
  {
    title: 'Nauka nowoczesnego frontendu | Paweł Gnat - Przeprogramowani ft. Gość',
    show: 'ft-gosc',
    date: '',
    duration: '00:42:11',
    description:
      'Paweł Gnat przebranżowił się do IT z budownictwa. Dzieli się wrażeniami z pierwszej edycji programu Opanuj Frontend: AI Edition.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Nauka-nowoczesnego-frontendu--Pawe-Gnat---Przeprogramowani-ft--Go-e2kj935',
    cover: FT_GOSC_COVER,
  },
];