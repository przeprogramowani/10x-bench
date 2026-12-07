export type PodcastSeriesId = 'opanuj-ai' | 'przeprogramowani';

export interface PodcastSeries {
  id: PodcastSeriesId;
  name: string;
  tagline: string;
  listeners: string;
  description: string;
  cover: string;
  spotifyUrl: string;
  appleUrl?: string;
}

export interface PodcastEpisode {
  id: string;
  series: PodcastSeriesId;
  title: string;
  guest?: string;
  duration: string;
  description: string;
  url: string;
  topics: string[];
  publishedLabel: string;
}

export const PODCAST_SERIES: Record<PodcastSeriesId, PodcastSeries> = {
  'opanuj-ai': {
    id: 'opanuj-ai',
    name: 'Opanuj.AI Podcast',
    tagline: 'Najpopularniejszy techniczny podcast o LLM i AI-Native w Polsce',
    listeners: 'Ponad 4 000 słuchaczy',
    description:
      'Comiesięczne podsumowania najważniejszych wydarzeń ze świata AI, dogłębne analizy pracy z agentami kodującymi oraz rozmowy z praktykami wdrażającymi LLM-y na produkcji.',
    cover: '/images/podcasts/opanuj-ai.jpg',
    spotifyUrl: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
  },
  przeprogramowani: {
    id: 'przeprogramowani',
    name: 'Przeprogramowani ft. Gość',
    tagline: 'Rozmowy dla głodnych wiedzy o architekturze, karierze i technologii',
    listeners: 'Ponad 3 800 słuchaczy',
    description:
      'Wywiady z doświadczonymi inżynierami, architektami i liderami technicznymi. O dojrzewaniu w branży IT, projektowaniu systemów, języku angielskim i realiach nowoczesnego developmentu.',
    cover: '/images/podcasts/przeprogramowani-podcast.jpg',
    spotifyUrl: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    appleUrl: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
  },
};

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'e3t07jj',
    series: 'opanuj-ai',
    title: 'Produktywność czy wypalenie – jak AI wpływa na specjalistów IT',
    guest: 'Piotr Nabielec',
    duration: '00:20:55',
    publishedLabel: 'Listopad 2026',
    description:
      'Na zaproszenie organizatorów Infoshare Katowice 2026 przeprowadziliśmy wywiad z Piotrem Nabielcem — specjalistą produktywności, dobrostanu zawodowego i organizacji pracy w IT. O tempie zmian i tym, jak nie stracić równowagi w erze AI.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
    topics: ['AI', 'Produktywność', 'Dobrostan IT'],
  },
  {
    id: 'e3rv01l',
    series: 'opanuj-ai',
    title: 'AI nie zastępuje myślenia o kodzie (na szczęście)',
    duration: '00:52:42',
    publishedLabel: 'Październik 2026',
    description:
      'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z wizją bezobsługowego kodowania agentowego i pokazujemy, dlaczego inżynierski osąd staje się dziś ważniejszy niż kiedykolwiek.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
    topics: ['Agenci AI', 'Code Review', 'Inżynieria'],
  },
  {
    id: 'e3rdu6q',
    series: 'opanuj-ai',
    title: 'Jak pracują zespoły AI-Native',
    duration: '01:01:21',
    publishedLabel: 'Październik 2026',
    description:
      'Co się dzieje z pracą zespołu programistycznego, kiedy kod powstaje znacznie szybciej, niż człowiek jest w stanie go przejrzeć? Analizujemy, jak ewoluują procesy inżynieryjne w erze agentów AI.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
    topics: ['AI-Native', 'Zespoły IT', 'Procesy'],
  },
  {
    id: 'e3qabdr',
    series: 'opanuj-ai',
    title: 'Buduj z AI – dla siebie i w firmie',
    guest: 'Mateusz Wróbel',
    duration: '01:45:00',
    publishedLabel: 'Wrzesień 2026',
    description:
      'Mateusz Wróbel, Senior Software Engineer w Trivago z 16-letnim stażem, dzieli się doświadczeniami z budowania rozwiązań opartych o modele LLM od 2023 roku — zarówno w produktach korporacyjnych, jak i własnych projektach.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
    topics: ['LLM na produkcji', 'Wywiad', 'Architektura AI'],
  },
  {
    id: 'e3pn4mj',
    series: 'opanuj-ai',
    title: 'Plan mode to przeszłość – planowanie wręcz przeciwnie (+ nowy cookie banner epoki AI)',
    duration: '01:14:11',
    publishedLabel: 'Sierpień 2026',
    description:
      'Kiedy inżynierowie z Doliny Krzemowej ogłaszają koniec plan mode, my pokazujemy, dlaczego świadome planowanie architektury i wymagań nigdy nie było tak kluczowe w pracy z agentami.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Plan-mode-to-przeszo---planowanie-wrcz-przeciwnie--nowy-cookie-banner-epoki-AI--Opanuj-AI-e3pn4mj',
    topics: ['Workflow AI', 'Planowanie', 'Trendy'],
  },
  {
    id: 'e3o9hpt',
    series: 'opanuj-ai',
    title: 'Kod nie jest już wąskim gardłem. Nadchodzi AI-Native SDLC',
    duration: '01:32:30',
    publishedLabel: 'Lipiec 2026',
    description:
      'Co trzeba zmienić w software developmencie, kiedy samo pisanie kodu przestaje być najdroższą częścią procesu? Omawiamy AI-Native SDLC Playbook od Anthropic i porównujemy go z praktyką 10xDevs.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Kod-nie-jest-ju-wskim-gardem--Nadchodzi-AI-Native-SDLC--Opanuj-AI-e3o9hpt',
    topics: ['AI-Native SDLC', 'Anthropic', '10xDevs'],
  },
  {
    id: 'e38lmlo',
    series: 'przeprogramowani',
    title: 'Programista vs. Angielski: Od strachu do sukcesu',
    guest: 'Wiktoria Sitko',
    duration: '00:33:45',
    publishedLabel: 'Przeprogramowani ft. Gość',
    description:
      'W rozmowie z Wiktorią Sitko omawiamy największe bariery językowe programistów, wyjaśniamy dlaczego tradycyjne metody nauki zawodzą w IT i pokazujemy praktyczne strategie przełamywania blokady.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
    topics: ['Angielski w IT', 'Komunikacja', 'Kariera'],
  },
  {
    id: 'e380adn',
    series: 'przeprogramowani',
    title: 'O dojrzewaniu zawodowym programisty',
    guest: 'Wojciech Trawiński',
    duration: '00:45:56',
    publishedLabel: 'Przeprogramowani ft. Gość',
    description:
      'Wojciech Trawiński, Senior Software Engineer w XTB, opowiada o drodze od początkującego entuzjasty do świadomego profesjonalisty — i o tym, dlaczego sama „ciężka praca” nie gwarantuje sukcesu.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
    topics: ['Rozwój zawodowy', 'Seniority', 'Kariera'],
  },
  {
    id: 'e2pfjg3',
    series: 'przeprogramowani',
    title: 'Architektura frontendu: Co naprawdę ma znaczenie?',
    guest: 'Tomasz Ducin',
    duration: '01:16:44',
    publishedLabel: 'Przeprogramowani ft. Gość',
    description:
      'W rozmowie z Tomaszem Ducinem badamy, jak architektura frontendu wykracza poza wybór konkretnego frameworka i skupia się na kluczowych decyzjach kształtujących długofalową jakość systemu.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
    topics: ['Frontend', 'Architektura', 'Decyzje techniczne'],
  },
  {
    id: 'e2nepgm',
    series: 'przeprogramowani',
    title: 'Co nowego w TypeScript? Zmiany w języku i plany konferencyjne',
    duration: '01:36:34',
    publishedLabel: 'LIVE Q&A',
    description:
      'Zapis sesji LIVE Q&A o kierunku rozwoju TypeScripta, praktycznych zmianach w języku, kulisach tworzenia kursu Opanuj TypeScript oraz wydarzeniach społecznościowych.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Co-nowego-w-TypeScript--Zmiany-w-jzyku-i-nasze-plany-konferencyjne-LIVE-YT-e2nepgm',
    topics: ['TypeScript', 'Live Q&A', 'Społeczność'],
  },
  {
    id: 'e2kqhp6',
    series: 'przeprogramowani',
    title: 'No-code i Low-code – przyszłość tworzenia aplikacji?',
    guest: 'Kamil Tarczyński',
    duration: '00:36:31',
    publishedLabel: 'Przeprogramowani ft. Gość',
    description:
      'Kamil Tarczyński, Co-founder i CTO agencji havenocode, opowiada o realnych możliwościach, ograniczeniach i miejscu platform no-code/low-code obok klasycznej inżynierii oprogramowania.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/No-code-i-Low-code---przyszo-tworzenia-aplikacji---Kamil-Tarczyski---Przeprogramowani-ft--Go-e2kqhp6',
    topics: ['No-code', 'Produkty', 'Architektura'],
  },
  {
    id: 'e2kj935',
    series: 'przeprogramowani',
    title: 'Nauka nowoczesnego frontendu i przebranżowienie do IT',
    guest: 'Paweł Gnat',
    duration: '00:42:11',
    publishedLabel: 'Przeprogramowani ft. Gość',
    description:
      'Paweł Gnat, który przeszedł do frontendu z branży budowlanej, dzieli się kulisami swojej drogi edukacyjnej, pracy projektowej i doświadczeniami z programu Opanuj Frontend: AI Edition.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Nauka-nowoczesnego-frontendu--Pawe-Gnat---Przeprogramowani-ft--Go-e2kj935',
    topics: ['Opanuj Frontend', 'Nauka', 'Kariera'],
  },
];
