export type PodcastSeriesId = 'opanuj-ai' | 'przeprogramowani-gosc';

export interface PodcastEpisode {
  id: string;
  series: PodcastSeriesId;
  seriesLabel: string;
  title: string;
  guest?: string;
  date: string;
  dateFormatted: string;
  duration: string;
  summary: string;
  topics: string[];
  url: string;
  featured?: boolean;
}

export interface PodcastShow {
  id: PodcastSeriesId;
  name: string;
  listeners: string;
  tagline: string;
  description: string;
  spotifyUrl: string;
  appleUrl: string;
  rssUrl?: string;
}

export const PODCAST_SHOWS: PodcastShow[] = [
  {
    id: 'opanuj-ai',
    name: 'Opanuj.AI Podcast',
    listeners: '4 000+ słuchaczy',
    tagline: 'Najważniejsze tematy ze świata AI i AI-Native Engineering',
    description:
      'Techniczne rozmowy Przemka Smyrdka i Marcina Czarkowskiego o modelach LLM, agentach programistycznych, architekturze AI-Native SDLC oraz realnym wpływie AI na zespoły inżynierskie.',
    spotifyUrl: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
    appleUrl: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
  },
  {
    id: 'przeprogramowani-gosc',
    name: 'Przeprogramowani ft. Gość',
    listeners: '3 800+ słuchaczy',
    tagline: 'Rozmowy dla głodnych wiedzy o programowaniu i karierze w IT',
    description:
      'Głębokie wywiady z praktykami, architektami, liderami technologicznymi i ekspertami branży o dojrzewaniu zawodowym, architekturze frontendu, TypeScripcie i rozwoju osobistym.',
    spotifyUrl: 'https://open.spotify.com/show/3yVvOAXSYq6sQB02w4A4wo',
    appleUrl: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
    rssUrl: 'https://anchor.fm/s/22544b7c/podcast/rss',
  },
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'produktywnosc-czy-wypalenie',
    series: 'opanuj-ai',
    seriesLabel: 'Opanuj.AI Podcast',
    title: 'Produktywność czy wypalenie — jak AI wpływa na specjalistów IT',
    guest: 'Piotr Nabielec',
    date: '2026-11-20',
    dateFormatted: '20 listopada 2026',
    duration: '00:20:55',
    summary:
      'Wywiad nagrany podczas Infoshare Katowice 2026 z Piotrem Nabielcem — ekspertem produktywności i dobrostanu zawodowego. Rozmawiamy o tym, jak korzystać z potencjału AI bez wpadania w pułapkę przepracowania i wypalenia.',
    topics: ['Produktywność', 'Wellbeing', 'AI w pracy', 'Infoshare'],
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
    featured: true,
  },
  {
    id: 'ai-nie-zastepuje-myslenia',
    series: 'opanuj-ai',
    seriesLabel: 'Opanuj.AI Podcast',
    title: 'AI nie zastępuje myślenia o kodzie (na szczęście)',
    date: '2026-11-13',
    dateFormatted: '13 listopada 2026',
    duration: '00:52:42',
    summary:
      'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z mitem bezobsługowego kodowania agentowego i analizujemy na przykładzie głośnych case studies, dlaczego inżynieryjny osąd jest dziś cenniejszy niż kiedykolwiek.',
    topics: ['Code Review', 'Architektura', 'Agenci AI'],
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
  },
  {
    id: 'jak-pracuja-zespoly-ai-native',
    series: 'opanuj-ai',
    seriesLabel: 'Opanuj.AI Podcast',
    title: 'Jak pracują zespoły AI-Native',
    date: '2026-10-30',
    dateFormatted: '30 października 2026',
    duration: '01:01:21',
    summary:
      'Co dzieje się z pracą programisty, gdy kod powstaje szybciej, niż człowiek jest w stanie go przeczytać? Analizujemy ewolucję procesów zespołowych, code review, dyżurów on-call oraz struktury nowoczesnych zespołów inżynierskich.',
    topics: ['AI-Native', 'Zespoły IT', 'Procesy'],
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
  },
  {
    id: 'buduj-z-ai-mateusz-wrobel',
    series: 'opanuj-ai',
    seriesLabel: 'Opanuj.AI Podcast',
    title: 'Buduj z AI — dla siebie i w firmie',
    guest: 'Mateusz Wróbel',
    date: '2026-10-11',
    dateFormatted: '11 października 2026',
    duration: '01:45:00',
    summary:
      'Mateusz Wróbel, Senior Software Engineer w Trivago z 16-letnim stażem, dzieli się praktyką budowania rozwiązań opartych o LLM zarówno we własnym home labie, jak i w produkcyjnych systemach komercyjnych.',
    topics: ['LLM na produkcji', 'Home Lab', 'Human-in-the-loop'],
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
  },
  {
    id: 'plan-mode-to-przeszlosc',
    series: 'opanuj-ai',
    seriesLabel: 'Opanuj.AI Podcast',
    title: 'Plan mode to przeszłość — planowanie wręcz przeciwnie (+ nowy cookie banner epoki AI)',
    date: '2026-10-01',
    dateFormatted: '1 października 2026',
    duration: '01:14:11',
    summary:
      'Kiedy inżynierowie z Doliny Krzemowej ogłaszają koniec plan mode, my pokazujemy, dlaczego precyzyjne planowanie architektury i zadań zyskuje na znaczeniu w epoce autonomicznych agentów.',
    topics: ['Planowanie', 'Workflow AI', 'Architektura'],
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Plan-mode-to-przeszo---planowanie-wrcz-przeciwnie--nowy-cookie-banner-epoki-AI--Opanuj-AI-e3pn4mj',
  },
  {
    id: 'ai-native-sdlc',
    series: 'opanuj-ai',
    seriesLabel: 'Opanuj.AI Podcast',
    title: 'Kod nie jest już wąskim gardłem. Nadchodzi AI-Native SDLC',
    date: '2026-09-03',
    dateFormatted: '3 września 2026',
    duration: '01:32:30',
    summary:
      'Co trzeba zmienić w software developmencie, kiedy napisanie kodu przestaje być najdroższą częścią procesu? Omawiamy AI-Native SDLC Playbook i porównujemy go z metodyką 10xDevs.',
    topics: ['SDLC', '10xDevs', 'Anthropic Playbook'],
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Kod-nie-jest-ju-wskim-gardem--Nadchodzi-AI-Native-SDLC--Opanuj-AI-e3o9hpt',
  },
  {
    id: 'programista-vs-angielski',
    series: 'przeprogramowani-gosc',
    seriesLabel: 'Przeprogramowani ft. Gość',
    title: 'Programista vs. Angielski: Od strachu do sukcesu',
    guest: 'Wiktoria Sitko',
    date: '2025-10-15',
    dateFormatted: '15 października 2025',
    duration: '00:33:45',
    summary:
      'W rozmowie z Wiktorią Sitko rozkładamy na czynniki pierwsze bariery językowe programistów, sprawdzamy dlaczego tradycyjne metody zawodzą i jak skutecznie opanować angielski w międzynarodowych projektach IT.',
    topics: ['Kariera IT', 'Angielski', 'Komunikacja'],
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
  },
  {
    id: 'dojrzewanie-zawodowe-programisty',
    series: 'przeprogramowani-gosc',
    seriesLabel: 'Przeprogramowani ft. Gość',
    title: 'O dojrzewaniu zawodowym programisty',
    guest: 'Wojciech Trawiński',
    date: '2025-09-11',
    dateFormatted: '11 września 2025',
    duration: '00:45:56',
    summary:
      'Wojciech Trawiński, Senior Software Engineer w XTB, opowiada o drodze od młodego entuzjasty kodu do dojrzałego inżyniera rozwiązującego realne problemy biznesowe — i dlaczego sam mit ciężkiej pracy nie wystarcza.',
    topics: ['Seniority', 'Rozwój kariery', 'Biznes'],
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
  },
  {
    id: 'architektura-frontendu-tomasz-ducin',
    series: 'przeprogramowani-gosc',
    seriesLabel: 'Przeprogramowani ft. Gość',
    title: 'Architektura frontendu: Co naprawdę ma znaczenie?',
    guest: 'Tomasz Ducin',
    date: '2025-02-18',
    dateFormatted: '18 lutego 2025',
    duration: '01:16:44',
    summary:
      'W rozmowie z Tomaszem Ducinem badamy, w jaki sposób architektura wykracza poza wybór konkretnego frameworka, koncentrując się na kluczowych decyzjach kształtujących charakterystykę i utrzymywalność systemu.',
    topics: ['Architektura', 'Frontend', 'Design Systems'],
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
  },
  {
    id: 'co-nowego-w-typescript',
    series: 'przeprogramowani-gosc',
    seriesLabel: 'Przeprogramowani ft. Gość',
    title: 'Co nowego w TypeScript? Zmiany w języku i plany konferencyjne (LIVE)',
    date: '2025-01-21',
    dateFormatted: '21 stycznia 2025',
    duration: '01:36:34',
    summary:
      'Sesja LIVE Q&A poświęcona nowościom w TypeScript 5, typowaniu nowoczesnych projektów React oraz kulisom programu Opanuj TypeScript: Frontend Pro.',
    topics: ['TypeScript', 'React', 'LIVE Q&A'],
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Co-nowego-w-TypeScript--Zmiany-w-jzyku-i-nasze-plany-konferencyjne-LIVE-YT-e2nepgm',
  },
  {
    id: 'nocode-lowcode-kamil-tarczynski',
    series: 'przeprogramowani-gosc',
    seriesLabel: 'Przeprogramowani ft. Gość',
    title: 'No-code i Low-code — przyszłość tworzenia aplikacji?',
    guest: 'Kamil Tarczyński',
    date: '2024-11-12',
    dateFormatted: '12 listopada 2024',
    duration: '00:36:31',
    summary:
      'Kamil Tarczyński, Co-founder i CTO agencji havenocode, opowiada o realnym potencjale, ograniczeniach i miejscu narzędzi no-code/low-code obok klasycznego programowania.',
    topics: ['No-Code', 'Low-Code', 'Produkty'],
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/No-code-i-Low-code---przyszo-tworzenia-aplikacji---Kamil-Tarczyski---Przeprogramowani-ft--Go-e2kqhp6',
  },
  {
    id: 'nauka-nowoczesnego-frontendu',
    series: 'przeprogramowani-gosc',
    seriesLabel: 'Przeprogramowani ft. Gość',
    title: 'Nauka nowoczesnego frontendu — historia przebranżowienia',
    guest: 'Paweł Gnat',
    date: '2024-10-29',
    dateFormatted: '29 października 2024',
    duration: '00:42:11',
    summary:
      'Paweł Gnat, frontend developer który przeszedł do IT z budownictwa, dzieli się swoją drogą nauki, wyzwaniami w pierwszych projektach i doświadczeniami z programu Opanuj Frontend: AI Edition.',
    topics: ['Opanuj Frontend', 'Przebranżowienie', 'Nauka'],
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Nauka-nowoczesnego-frontendu--Pawe-Gnat---Przeprogramowani-ft--Go-e2kj935',
  },
];
