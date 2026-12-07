export interface PodcastEpisode {
  id: string;
  show: 'opanuj-ai' | 'przeprogramowani';
  showName: string;
  title: string;
  description: string;
  publishedAt: string;
  duration: string;
  link: string;
  audioUrl?: string;
  coverImage: string;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  url: string;
  thumbnail: string;
  views?: number;
  category: 'AI & Agenci' | '10xDevs' | 'Wywiady & Konferencje' | 'Inżynieria';
}

const OPANUJ_AI_RSS = 'https://anchor.fm/s/e2cb03d0/podcast/rss';
const PRZEPROGRAMOWANI_RSS = 'https://anchor.fm/s/c72d808/podcast/rss';
const YOUTUBE_FEED =
  'https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw';

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripHtml(html: string): string {
  return decodeXmlEntities(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const escaped = tag.replace(':', '\\:');
  const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]).trim() : '';
}

function extractAttr(block: string, tag: string, attr: string): string {
  const escaped = tag.replace(':', '\\:');
  const regex = new RegExp(`<${escaped}[^>]*\\s${attr}="([^"]*)"`, 'i');
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]).trim() : '';
}

function formatDuration(raw: string): string {
  if (!raw) return '';
  if (raw.includes(':')) return raw;
  const totalSeconds = Number.parseInt(raw, 10);
  if (Number.isNaN(totalSeconds)) return raw;
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function parseIsoDate(raw: string): string {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return '2026-11-01';
  return d.toISOString();
}

function classifyVideo(title: string, description: string): YouTubeVideo['category'] {
  const hay = `${title} ${description}`.toLowerCase();
  if (hay.includes('10xdevs') || hay.includes('10xworkflow') || hay.includes('demo day')) {
    return '10xDevs';
  }
  if (
    hay.includes('gość:') ||
    hay.includes('infoshare') ||
    hay.includes('konferencji') ||
    hay.includes('wywiad') ||
    hay.includes('hackathon')
  ) {
    return 'Wywiady & Konferencje';
  }
  if (
    hay.includes('ai') ||
    hay.includes('agent') ||
    hay.includes('claude') ||
    hay.includes('cursor') ||
    hay.includes('gpt') ||
    hay.includes('llm')
  ) {
    return 'AI & Agenci';
  }
  return 'Inżynieria';
}

export const FALLBACK_PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'opanuj-ai-e3t07jj',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    description:
      'Na zaproszenie organizatorów Infoshare Katowice 2026 przeprowadziliśmy wywiad z Piotrem Nabielcem — specjalistą tematyki produktywności, dobrostanu zawodowego i organizacji pracy. Wspólnie sprawdzamy, jak presja adopcji AI wpływa na programistów.',
    publishedAt: '2026-11-25T10:00:00.000Z',
    duration: '00:20:55',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
    coverImage: '/img/podcasts/opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3rv01l',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'AI nie zastępuje myślenia o kodzie (na szczęście) | Opanuj.AI',
    description:
      'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z wizją bezobsługowego kodowania agentowego i analizujemy problem overengineeringu generowanego przez modele LLM.',
    publishedAt: '2026-11-13T10:00:00.000Z',
    duration: '00:52:42',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
    coverImage: '/img/podcasts/opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3rdu6q',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Jak Pracują Zespoły AI-Native | Opanuj AI',
    description:
      'Co się dzieje z pracą programisty, kiedy kod powstaje szybciej, niż człowiek jest w stanie go przeczytać? Omawiamy, jak zmieniają się procesy inżynierskie, code review i kultura pracy w zespołach AI-Native.',
    publishedAt: '2026-10-30T10:00:00.000Z',
    duration: '01:01:21',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
    coverImage: '/img/podcasts/opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3qabdr',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Buduj z AI - dla siebie i w firmie | Gość: Mateusz Wróbel | Opanuj.AI',
    description:
      'Mateusz Wróbel, Senior Software Engineer w Trivago z 16-letnim stażem, opowiada o tym, jak od 2023 roku buduje produkcyjne rozwiązania oparte o LLM-y i jak wygląda codzienność programisty w epoce agentów.',
    publishedAt: '2026-10-11T10:00:00.000Z',
    duration: '01:45:00',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
    coverImage: '/img/podcasts/opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3pn4mj',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Plan mode to przeszłość - planowanie wręcz przeciwnie (+ nowy cookie banner epoki AI)',
    description:
      'Kiedy inżynierowie z Doliny Krzemowej zapowiadają koniec plan mode, my mówimy: planowanie nigdy nie było tak ważne. Porządkujemy definicje i pokazujemy, jak planować pracę z agentami.',
    publishedAt: '2026-10-01T10:00:00.000Z',
    duration: '01:14:11',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Plan-mode-to-przeszo---planowanie-wrcz-przeciwnie--nowy-cookie-banner-epoki-AI--Opanuj-AI-e3pn4mj',
    coverImage: '/img/podcasts/opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3o9hpt',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Kod nie jest już wąskim gardłem. Nadchodzi AI-Native SDLC | Opanuj.AI',
    description:
      'Co trzeba zmienić w software developmencie, kiedy napisanie kodu przestaje być najdroższą częścią procesu? Omawiamy AI-Native SDLC Playbook od Anthropic i porównujemy go z podejściem 10xDevs.',
    publishedAt: '2026-09-03T10:00:00.000Z',
    duration: '01:32:30',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Kod-nie-jest-ju-wskim-gardem--Nadchodzi-AI-Native-SDLC--Opanuj-AI-e3o9hpt',
    coverImage: '/img/podcasts/opanuj-ai.jpg',
  },
  {
    id: 'przeprogramowani-e38lmlo',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani ft. Gość',
    title: 'Programista vs. Angielski: Od strachu do sukcesu, Wiktoria Sitko',
    description:
      'W rozmowie z Wiktorią Sitko omawiamy największe bariery językowe programistów, dlaczego tradycyjne metody nauki zawodzą w IT oraz jak skutecznie rozwinąć płynność w pracy międzynarodowej.',
    publishedAt: '2025-09-25T10:00:00.000Z',
    duration: '00:33:45',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
    coverImage: '/img/podcasts/przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e380adn',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani ft. Gość',
    title: 'O dojrzewaniu zawodowym programisty, Wojciech Trawiński',
    description:
      'Wojciech Trawiński, Senior Software Engineer w XTB, opowiada jak przejść drogę od młodego entuzjasty do doświadczonego inżyniera oraz dlaczego mit „ciężka praca = sukces” w IT nie wystarcza.',
    publishedAt: '2025-09-10T10:00:00.000Z',
    duration: '00:45:56',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
    coverImage: '/img/podcasts/przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e2pfjg3',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani ft. Gość',
    title: 'Architektura frontendu: Co naprawdę ma znaczenie? Tomasz Ducin',
    description:
      'Z Tomaszem Ducinem badamy, w jaki sposób architektura wykracza poza wybór konkretnych frameworków, koncentrując się na kluczowych decyzjach kształtujących długofalową charakterystykę systemu.',
    publishedAt: '2024-10-10T10:00:00.000Z',
    duration: '01:16:44',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
    coverImage: '/img/podcasts/przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e2nepgm',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani ft. Gość',
    title: 'Co nowego w TypeScript? Zmiany w języku i nasze plany konferencyjne (LIVE YT)',
    description:
      'Rozmowa o nowościach w ekosystemie TypeScript, pracy nad szkoleniem Opanuj TypeScript oraz o tym, jak wykorzystywać system typów w codziennej praktyce produkcyjnej.',
    publishedAt: '2024-08-21T10:00:00.000Z',
    duration: '01:36:34',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Co-nowego-w-TypeScript--Zmiany-w-jzyku-i-nasze-plany-konferencyjne-LIVE-YT-e2nepgm',
    coverImage: '/img/podcasts/przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e2kqhp6',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani ft. Gość',
    title: 'No-code i Low-code - przyszłość tworzenia aplikacji? | Kamil Tarczyński',
    description:
      'Kamil Tarczyński (Co-founder & CTO havenocode) opowiada o realnym potencjale, ograniczeniach i miejscu narzędzi no-code oraz low-code w nowoczesnych zespołach produktowych.',
    publishedAt: '2024-06-13T10:00:00.000Z',
    duration: '00:36:31',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/No-code-i-Low-code---przyszo-tworzenia-aplikacji---Kamil-Tarczyski---Przeprogramowani-ft--Go-e2kqhp6',
    coverImage: '/img/podcasts/przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e2kj935',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani ft. Gość',
    title: 'Nauka nowoczesnego frontendu | Paweł Gnat',
    description:
      'Paweł Gnat — frontend developer, który przebranżowił się do IT z budownictwa — dzieli się doświadczeniami z nauki w programie Opanuj Frontend: AI Edition i budowania solidnych fundamentów.',
    publishedAt: '2024-06-06T10:00:00.000Z',
    duration: '00:42:11',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Nauka-nowoczesnego-frontendu--Pawe-Gnat---Przeprogramowani-ft--Go-e2kj935',
    coverImage: '/img/podcasts/przeprogramowani.jpg',
  },
];

export const FALLBACK_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains - raport i wnioski po konferencji Air Day Poland 2026',
    description:
      'Czy JetBrains odzyska pozycję w epoce agentów AI? Sprawdzamy strategię JetBrains Air, fabryki oprogramowania i governance po konferencji Air Day Poland 2026.',
    publishedAt: '2026-12-05T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=DmD_rZxDIIc',
    thumbnail: 'https://i.ytimg.com/vi/DmD_rZxDIIc/hqdefault.jpg',
    views: 6137,
    category: 'Wywiady & Konferencje',
  },
  {
    id: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI - interfejs użytkownika',
    description:
      'Gdzie AI jeszcze nie dowozi? Marcin Czarkowski analizuje, dlaczego projektowanie i implementacja świetnego UI pozostaje jednym z największych wyzwań dla agentów AI.',
    publishedAt: '2026-11-25T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=feDrLDT3J4M',
    thumbnail: 'https://i.ytimg.com/vi/feDrLDT3J4M/hqdefault.jpg',
    views: 1815,
    category: 'AI & Agenci',
  },
  {
    id: 'ZCP_hpvwndE',
    title: 'Czego brakuje programiście zakochanemu w AI?',
    description:
      'Czy przegięliśmy z tempem adopcji AI? Piotr Nabielec z Productivity by Heart opowiada o tym, jak sztuczna inteligencja wyciąga na wierzch problem odpuszczania i higieny pracy.',
    publishedAt: '2026-11-23T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=ZCP_hpvwndE',
    thumbnail: 'https://i.ytimg.com/vi/ZCP_hpvwndE/hqdefault.jpg',
    views: 1679,
    category: 'Wywiady & Konferencje',
  },
  {
    id: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    description:
      'Wywiad nagrany podczas Infoshare Katowice 2026 o produktywności, dobrostanie zawodowym i organizacji pracy programistów w dobie błyskawicznego rozwoju AI.',
    publishedAt: '2026-11-20T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=_fEoLWNME_Q',
    thumbnail: 'https://i.ytimg.com/vi/_fEoLWNME_Q/hqdefault.jpg',
    views: 3055,
    category: 'Wywiady & Konferencje',
  },
  {
    id: 'ANeMTAvDlxs',
    title: 'herdr - opanuj stado agentów AI - Claude Code, Codex i Cursor w jednym workflow (Fragment 10xDevs)',
    description:
      'Jeden agent AI potrafi znacząco przyspieszyć pracę programisty. Zobacz, jak koordynować całe stado agentów (Claude Code, Codex, Cursor) w jednym spójnym workflow.',
    publishedAt: '2026-11-04T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=ANeMTAvDlxs',
    thumbnail: 'https://i.ytimg.com/vi/ANeMTAvDlxs/hqdefault.jpg',
    views: 13293,
    category: '10xDevs',
  },
  {
    id: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią twoją pracę',
    description:
      'Wdrażasz agentów AI w zespole, ale zamiast przyspieszenia toniecie w konfliktach na merge’u i gigantycznych kolejkach do Code Review? Pokazujemy, jak przeprojektować proces.',
    publishedAt: '2026-10-26T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=TGVtRGHhruM',
    thumbnail: 'https://i.ytimg.com/vi/TGVtRGHhruM/hqdefault.jpg',
    views: 18950,
    category: 'AI & Agenci',
  },
  {
    id: 'PMdfO1_T0Co',
    title: 'Tego AI nie potrafi w 2026 (Infoshare Katowice 2026)',
    description:
      'Mimo dynamicznego wzrostu możliwości modeli LLM, wciąż istnieją kluczowe obszary inżynierii oprogramowania, w których technologia wykazuje konkretne ograniczenia.',
    publishedAt: '2026-11-20T10:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=PMdfO1_T0Co',
    thumbnail: 'https://i.ytimg.com/vi/PMdfO1_T0Co/hqdefault.jpg',
    views: 608,
    category: 'Wywiady & Konferencje',
  },
  {
    id: 'Qc7lAZeNXt8',
    title: 'Jak testować AI i ufać wynikom benchmarków?',
    description:
      'Kulisy tworzenia rzetelnych ewaluacji modeli językowych dla programistów i praktyczne podejście do oceny jakości generowanego kodu.',
    publishedAt: '2026-10-12T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=Qc7lAZeNXt8',
    thumbnail: 'https://i.ytimg.com/vi/Qc7lAZeNXt8/hqdefault.jpg',
    views: 1720,
    category: 'AI & Agenci',
  },
  {
    id: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI - wprowadź porządek do projektowego chaosu | 10xDevs',
    description:
      'Agent AI może pracować z Tobą ramię w ramię nie tylko nad kodem TypeScript, ale też nad dokumentacją, wymaganiami domenowymi i Event Stormingiem.',
    publishedAt: '2026-09-14T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=wpWX4yI4DgA',
    thumbnail: 'https://i.ytimg.com/vi/wpWX4yI4DgA/hqdefault.jpg',
    views: 4576,
    category: '10xDevs',
  },
  {
    id: 'kvvQ-W66VHM',
    title: 'Chmurowe AI to koniec lokalnego developmentu? | 10xDevs Demo Day',
    description:
      'Dyskusja z 10xDevs Demo Day o przyszłości środowisk deweloperskich — gdzie kończy się lokalny terminal, a zaczynają chmurowi agenci programistyczni.',
    publishedAt: '2026-09-13T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=kvvQ-W66VHM',
    thumbnail: 'https://i.ytimg.com/vi/kvvQ-W66VHM/hqdefault.jpg',
    views: 3798,
    category: '10xDevs',
  },
  {
    id: '8cHXeQN2tQw',
    title: 'AI w dużych firmach VS social media | 10xDevs Demo Day',
    description:
      'Shared AI-Registry, czyli współdzielony rejestr artefaktów AI w organizacjach — jak realne wdrożenia w dużych firmach różnią się od viralowych dem w social mediach.',
    publishedAt: '2026-09-12T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=8cHXeQN2tQw',
    thumbnail: 'https://i.ytimg.com/vi/8cHXeQN2tQw/hqdefault.jpg',
    views: 2595,
    category: '10xDevs',
  },
  {
    id: 'rRM4pXF_4yw',
    title: 'Programowanie kiedyś vs dziś',
    description:
      'Krótkie porównanie codzienności programisty sprzed ery agentów AI z dzisiejszym AI-Native workflow.',
    publishedAt: '2026-09-29T12:00:00.000Z',
    url: 'https://www.youtube.com/watch?v=rRM4pXF_4yw',
    thumbnail: 'https://i.ytimg.com/vi/rRM4pXF_4yw/hqdefault.jpg',
    views: 5806,
    category: 'Inżynieria',
  },
];

async function fetchWithTimeout(url: string, timeoutMs = 8000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'PrzeprogramowaniWeb/1.0 (+https://przeprogramowani.pl)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchSinglePodcastFeed(
  url: string,
  show: PodcastEpisode['show'],
  showName: string,
  coverImage: string,
  limit = 8
): Promise<PodcastEpisode[]> {
  const xml = await fetchWithTimeout(url);
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
  return items.slice(0, limit).map((item, idx) => {
    const title = extractTag(item, 'title');
    const rawDesc = extractTag(item, 'description');
    const description = stripHtml(rawDesc).slice(0, 260);
    const pubDate = extractTag(item, 'pubDate');
    const duration = formatDuration(extractTag(item, 'itunes:duration'));
    const link = extractTag(item, 'link');
    const audioUrl = extractAttr(item, 'enclosure', 'url') || undefined;
    const guid = extractTag(item, 'guid') || `${show}-${idx}`;

    return {
      id: `${show}-${guid.slice(-16).replace(/[^a-zA-Z0-9_-]/g, '') || idx}`,
      show,
      showName,
      title,
      description: description.length >= 258 ? `${description.trim()}…` : description,
      publishedAt: parseIsoDate(pubDate),
      duration,
      link,
      audioUrl,
      coverImage,
    };
  });
}

let cachedPodcasts: Promise<PodcastEpisode[]> | null = null;
let cachedVideos: Promise<YouTubeVideo[]> | null = null;

export function getPodcastEpisodes(): Promise<PodcastEpisode[]> {
  if (!cachedPodcasts) {
    cachedPodcasts = (async () => {
      try {
        const [opanujAI, przeprogramowani] = await Promise.all([
          fetchSinglePodcastFeed(
            OPANUJ_AI_RSS,
            'opanuj-ai',
            'Opanuj.AI Podcast',
            '/img/podcasts/opanuj-ai.jpg',
            8
          ),
          fetchSinglePodcastFeed(
            PRZEPROGRAMOWANI_RSS,
            'przeprogramowani',
            'Przeprogramowani ft. Gość',
            '/img/podcasts/przeprogramowani.jpg',
            8
          ),
        ]);
        const merged = [...opanujAI, ...przeprogramowani].filter((ep) => ep.title);
        if (merged.length > 0) {
          return merged.sort(
            (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
          );
        }
      } catch (err) {
        console.warn('[feeds] Podcast RSS fetch failed, using fallback data:', err);
      }
      return FALLBACK_PODCAST_EPISODES;
    })();
  }
  return cachedPodcasts;
}

export function getYouTubeVideos(): Promise<YouTubeVideo[]> {
  if (!cachedVideos) {
    cachedVideos = (async () => {
      try {
        const xml = await fetchWithTimeout(YOUTUBE_FEED);
        const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) ?? [];
        const videos: YouTubeVideo[] = entries.slice(0, 12).map((entry) => {
          const id = extractTag(entry, 'yt:videoId');
          const title = extractTag(entry, 'title');
          const publishedAt = parseIsoDate(extractTag(entry, 'published'));
          const rawDesc = extractTag(entry, 'media:description');
          const firstParagraph = rawDesc
            .split(/\n+/)
            .map((l) => l.trim())
            .filter((l) => l && !l.startsWith('http') && !l.startsWith('#'))[0] ?? '';
          const description =
            firstParagraph.length > 220
              ? `${firstParagraph.slice(0, 220).trim()}…`
              : firstParagraph || 'Materiał wideo z kanału YouTube Przeprogramowani.';
          const viewsRaw = extractAttr(entry, 'media:statistics', 'views');
          const views = viewsRaw ? Number.parseInt(viewsRaw, 10) : undefined;

          return {
            id,
            title,
            description,
            publishedAt,
            url: `https://www.youtube.com/watch?v=${id}`,
            thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
            views: Number.isNaN(views ?? NaN) ? undefined : views,
            category: classifyVideo(title, description),
          };
        });
        if (videos.length > 0) {
          return videos;
        }
      } catch (err) {
        console.warn('[feeds] YouTube Atom fetch failed, using fallback data:', err);
      }
      return FALLBACK_YOUTUBE_VIDEOS;
    })();
  }
  return cachedVideos;
}

export function formatPolishDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatViews(views?: number): string {
  if (!views) return '';
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1).replace('.', ',')} tys. wyświetleń`;
  }
  return `${views} wyświetleń`;
}
