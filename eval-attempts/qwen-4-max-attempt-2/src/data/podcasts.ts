export interface Episode {
  title: string;
  description: string;
  url: string;
  duration: string;
  date?: string;
}

export interface PodcastPlatform {
  name: string;
  url: string;
}

export interface PodcastShow {
  id: string;
  name: string;
  listeners: string;
  description: string;
  cover: string;
  episodes: Episode[];
  platforms: PodcastPlatform[];
}

export const SHOWS: PodcastShow[] = [
  {
    id: 'opanuj-ai',
    name: 'Opanuj.AI Podcast',
    listeners: '4000+ słuchaczy',
    description:
      'Comiesięczne podsumowanie najważniejszych wydarzeń ze świata AI — bez hype\u2019u, z inżynierskim kontekstem. Najpopularniejszy techniczny podcast o LLM w Polsce.',
    cover: '/img/podcast-opanuj-ai.jpg',
    episodes: [
      {
        title: 'Produktywność czy wypalenie — jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
        description:
          'Na zaproszenie organizatorów Infoshare Katowice 2026 rozmawiamy z Piotrem Nabielcem o produktywności, dobrostanie zawodowym i organizacji pracy w epoce AI.',
        url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
        duration: '00:20:55',
        date: '2026-11-25',
      },
      {
        title: 'AI nie zastępuje myślenia o kodzie (na szczęście)',
        description:
          'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z wizją bezobsługowego kodowania agentowego.',
        url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
        duration: '00:52:42',
        date: '2026-11-13',
      },
      {
        title: 'Jak pracują zespoły AI-Native',
        description:
          'Co się dzieje z pracą programisty, kiedy kod powstaje szybciej, niż człowiek jest w stanie go przeczytać? O procesach, które przestają nadążać za agentami AI.',
        url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
        duration: '01:01:21',
        date: '2026-10-30',
      },
      {
        title: 'Buduj z AI — dla siebie i w firmie | Gość: Mateusz Wróbel',
        description:
          'Mateusz Wróbel, Senior Software Engineer w Trivago, o codziennej pracy programisty z LLM-ami — od pierwszych eksperymentów po firmowe wdrożenia.',
        url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
        duration: '01:45:00',
      },
      {
        title: 'Plan mode to przeszłość — planowanie wręcz przeciwnie (+ nowy cookie banner epoki AI)',
        description:
          'Kiedy inżynierowie z Doliny Krzemowej zapowiadają koniec plan mode, my mówimy: planowanie nigdy nie było tak ważne. Wyjaśniamy definicje, które zbyt łatwo są ze sobą mylone.',
        url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Plan-mode-to-przeszo---planowanie-wrcz-przeciwnie--nowy-cookie-banner-epoki-AI--Opanuj-AI-e3pn4mj',
        duration: '01:14:11',
      },
      {
        title: 'Kod nie jest już wąskim gardłem. Nadchodzi AI-Native SDLC',
        description:
          'Co trzeba zmienić w software developmencie, kiedy napisanie kodu przestaje być najdroższą częścią procesu? Omawiamy AI-Native SDLC Playbook od Anthropic.',
        url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Kod-nie-jest-ju-wskim-gardem--Nadchodzi-AI-Native-SDLC--Opanuj-AI-e3o9hpt',
        duration: '01:32:30',
      },
    ],
    platforms: [
      { name: 'Spotify', url: 'https://podcasters.spotify.com/pod/show/opanujai' },
      { name: 'Wszystkie odcinki', url: 'https://opanuj.ai' },
    ],
  },
  {
    id: 'ft-gosc',
    name: 'Przeprogramowani ft. Gość',
    listeners: '3800+ słuchaczy',
    description:
      'Rozmowy dla głodnych wiedzy — o karierze, architekturze, rozwoju osobistym i technologiach, które kształtują branżę IT.',
    cover: '/img/podcast-ft-gosc.jpg',
    episodes: [
      {
        title: 'Programista vs. Angielski: od strachu do sukcesu | Wiktoria Sitko',
        description:
          'O największych barierach językowych programistów, tym, dlaczego tradycyjne metody nauki zawodzą, i jak skutecznie uczyć się angielskiego w IT.',
        url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
        duration: '00:33:45',
      },
      {
        title: 'O dojrzewaniu zawodowym programisty | Wojciech Trawiński',
        description:
          'Senior Software Engineer w XTB o drodze od młodego entuzjasty do doświadczonego profesjonalisty — i o tym, dlaczego mit „ciężka praca = sukces” nie działa.',
        url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
        duration: '00:45:56',
      },
      {
        title: 'Architektura frontendu: co naprawdę ma znaczenie? | Tomasz Ducin',
        description:
          'O tym, jak architektura wykracza poza konkretne narzędzia i jakie decyzje naprawdę kształtują charakterystykę systemu.',
        url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
        duration: '01:16:44',
      },
      {
        title: 'Co nowego w TypeScript? Zmiany w języku i nasze plany konferencyjne (LIVE YT)',
        description:
          'LIVE Q&A o nadchodzącym szkoleniu Opanuj TypeScript, zmianach w języku i eventach, na których można przybić piątkę z Przeprogramowanymi.',
        url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Co-nowego-w-TypeScript--Zmiany-w-jzyku-i-nasze-plany-konferencyjne-LIVE-YT-e2nepgm',
        duration: '01:36:34',
      },
      {
        title: 'No-code i Low-code — przyszłość tworzenia aplikacji? | Kamil Tarczyński',
        description:
          'Co-founder i CTO agencji havenocode o potencjale, wyzwaniach i przyszłości aplikacji budowanych z platform no-code i low-code.',
        url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/No-code-i-Low-code---przyszo-tworzenia-aplikacji---Kamil-Tarczyski---Przeprogramowani-ft--Go-e2kqhp6',
        duration: '00:36:31',
      },
      {
        title: 'Nauka nowoczesnego frontendu | Paweł Gnat',
        description:
          'Frontend developer, który przebranżowił się do IT z budownictwa, dzieli się wrażeniami z pierwszej edycji programu Opanuj Frontend: AI Edition.',
        url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Nauka-nowoczesnego-frontendu--Pawe-Gnat---Przeprogramowani-ft--Go-e2kj935',
        duration: '00:42:11',
      },
    ],
    platforms: [
      { name: 'Apple Podcasts', url: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250' },
      { name: 'Spotify', url: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o' },
      { name: 'RSS', url: 'https://anchor.fm/s/22544b7c/podcast/rss' },
    ],
  },
];