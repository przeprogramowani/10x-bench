export interface PodcastEpisode {
  id: string;
  show: 'opanuj-ai' | 'przeprogramowani';
  showName: string;
  title: string;
  description: string;
  pubDate: string;
  formattedDate: string;
  duration: string;
  link: string;
  audioUrl: string;
  coverImage: string;
}

export interface YouTubeVideo {
  videoId: string;
  title: string;
  description: string;
  published: string;
  formattedDate: string;
  views: number;
  formattedViews: string;
  thumbnail: string;
  url: string;
  category: 'ai-agenci' | '10xdevs' | 'kariera';
}

const OPANUJ_AI_RSS = 'https://anchor.fm/s/e2cb03d0/podcast/rss';
const PRZEPROGRAMOWANI_RSS = 'https://anchor.fm/s/c72d808/podcast/rss';
const YOUTUBE_CHANNEL_ID = 'UCb2Y3vMeD6N4WDt5Acw7Arw';
const YOUTUBE_RSS = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\u00a0/g, ' ');
}

function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatPolishDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatDuration(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.includes(':')) {
    const parts = trimmed.split(':').map((p) => Number.parseInt(p, 10));
    if (parts.length === 3) {
      const [h, m] = parts;
      if (h > 0) return `${h} godz. ${m} min`;
      return `${m} min`;
    }
    if (parts.length === 2) {
      return `${parts[0]} min`;
    }
    return trimmed;
  }
  const totalSec = Number.parseInt(trimmed, 10);
  if (Number.isNaN(totalSec)) return trimmed;
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  return h > 0 ? `${h} godz. ${m} min` : `${m} min`;
}

export function formatPolishViews(views: number): string {
  if (!views || Number.isNaN(views)) return '';
  if (views >= 1000) {
    const k = (views / 1000).toFixed(1).replace('.', ',');
    return `${k} tys. wyświetleń`;
  }
  return `${views} wyświetleń`;
}

function inferVideoCategory(title: string, desc: string): YouTubeVideo['category'] {
  const text = `${title} ${desc}`.toLowerCase();
  if (text.includes('10xdevs') || text.includes('demo day') || text.includes('herdr') || text.includes('event storming')) {
    return '10xdevs';
  }
  if (text.includes('wypalenie') || text.includes('gość:') || text.includes('nabielec') || text.includes('programowanie kiedyś')) {
    return 'kariera';
  }
  return 'ai-agenci';
}

function parsePodcastRss(
  xml: string,
  show: 'opanuj-ai' | 'przeprogramowani',
  showName: string,
  fallbackCover: string,
  limit = 8
): PodcastEpisode[] {
  const matches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  return matches.slice(0, limit).map((match, idx) => {
    const block = match[1];
    const getTag = (tag: string) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
      if (!m) return '';
      return m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
    };
    const title = decodeHtmlEntities(getTag('title'));
    const pubDate = getTag('pubDate');
    const link = getTag('link');
    const durationRaw = getTag('itunes:duration');
    const audioUrl = block.match(/<enclosure[^>]+url="([^"]+)"/)?.[1] || '';
    const descFull = stripHtml(getTag('description'));
    const description = descFull.length > 230 ? `${descFull.slice(0, 227).trim()}…` : descFull;
    const guid = getTag('guid') || `${show}-${idx}`;

    return {
      id: `${show}-${guid.slice(-12).replace(/[^a-zA-Z0-9_-]/g, '')}-${idx}`,
      show,
      showName,
      title,
      description,
      pubDate,
      formattedDate: formatPolishDate(pubDate),
      duration: formatDuration(durationRaw),
      link,
      audioUrl,
      coverImage: fallbackCover,
    };
  });
}

function parseYouTubeRss(xml: string, limit = 12): YouTubeVideo[] {
  const matches = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
  return matches.slice(0, limit).map((match) => {
    const block = match[1];
    const getTag = (tag: string) =>
      block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`))?.[1]?.trim() || '';

    const videoId = getTag('yt:videoId');
    const title = decodeHtmlEntities(getTag('title'));
    const published = getTag('published');
    const viewsNum = Number.parseInt(block.match(/views="(\d+)"/)?.[1] || '0', 10);
    const rawDesc = decodeHtmlEntities(getTag('media:description')).replace(/\s+/g, ' ').trim();
    const description =
      rawDesc.length > 190
        ? `${rawDesc.slice(0, 187).trim()}…`
        : rawDesc || 'Materiał wideo z kanału Przeprogramowani na YouTube.';

    return {
      videoId,
      title,
      description,
      published,
      formattedDate: formatPolishDate(published),
      views: viewsNum,
      formattedViews: formatPolishViews(viewsNum),
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      category: inferVideoCategory(title, description),
    };
  });
}

// Verified fallback snapshot of real recent episodes (used if RSS fetch fails at build time)
const FALLBACK_PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'opanuj-ai-e3t07jj',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    description:
      'Wywiad nagrany podczas Infoshare Katowice 2026 z Piotrem Nabielcem — specjalistą tematyki produktywności, dobrostanu zawodowego i organizacji pracy w IT. Rozmawiamy o potencjale AI i ryzyku wypalenia.',
    pubDate: 'Wed, 25 Nov 2026 17:00:00 GMT',
    formattedDate: '25 lis 2026',
    duration: '20 min',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
    audioUrl:
      'https://anchor.fm/s/e2cb03d0/podcast/play/130079795/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-25%2F437592324-44100-2-86051f3ba36c68.mp3',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3rv01l',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'AI nie zastępuje myślenia o kodzie (na szczęście) | Opanuj.AI',
    description:
      'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z wizją bezobsługowego kodowania agentowego i omawiamy rolę inżynierskiego myślenia.',
    pubDate: 'Fri, 13 Nov 2026 06:00:00 GMT',
    formattedDate: '13 lis 2026',
    duration: '52 min',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
    audioUrl:
      'https://anchor.fm/s/e2cb03d0/podcast/play/128990709/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-7%2F436143895-44100-2-73138aa0d54278.mp3',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3rdu6q',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Jak Pracują Zespoły AI-Native | Opanuj AI',
    description:
      'Co się dzieje z pracą programisty, kiedy kod powstaje szybciej, niż człowiek jest w stanie go przeczytać? Jak przekształcają się procesy w zespołach pracujących z agentami AI.',
    pubDate: 'Fri, 30 Oct 2026 15:28:26 GMT',
    formattedDate: '30 paź 2026',
    duration: '1 godz. 1 min',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
    audioUrl:
      'https://anchor.fm/s/e2cb03d0/podcast/play/128431770/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-9-30%2F435434567-44100-2-227e1012237c9.mp3',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'opanuj-ai-e3qabdr',
    show: 'opanuj-ai',
    showName: 'Opanuj.AI Podcast',
    title: 'Buduj z AI - dla siebie i w firmie | Gość: Mateusz Wróbel | Opanuj.AI',
    description:
      'Mateusz Wróbel (Senior Software Engineer w Trivago) dzieli się doświadczeniami z codziennej pracy z LLM-ami i agentami AI — zarówno w projektach prywatnych, jak i produkcyjnych.',
    pubDate: 'Sun, 11 Oct 2026 16:00:00 GMT',
    formattedDate: '11 paź 2026',
    duration: '1 godz. 45 min',
    link: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
    audioUrl:
      'https://anchor.fm/s/e2cb03d0/podcast/play/127265659/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-9-10%2F433886507-44100-2-2d0289edfd18a.mp3',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'przeprogramowani-e38lmlo',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani Podcast',
    title: 'Programista vs. Angielski: Od strachu do sukcesu, Wiktoria Sitko | Przeprogramowani ft. Gość',
    description:
      'W rozmowie z Wiktorią Sitko omawiamy największe bariery językowe programistów, dlaczego tradycyjne metody nauki zawodzą i jak skutecznie komunikować się w międzynarodowych zespołach IT.',
    pubDate: 'Thu, 25 Sep 2025 04:00:00 GMT',
    formattedDate: '25 wrz 2025',
    duration: '33 min',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
    audioUrl:
      'https://anchor.fm/s/c72d808/podcast/play/108763256/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-8-24%2F408078600-44100-2-5963c9f06a197.mp3',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e380adn',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani Podcast',
    title: 'O dojrzewaniu zawodowym programisty, Wojciech Trawiński | Przeprogramowani ft. Gość',
    description:
      'Wojciech Trawiński, Senior Software Engineer w XTB opowiada o drodze od młodego entuzjasty do doświadczonego inżyniera, oddzielaniu ego od kodu i rozwiązywaniu problemów biznesowych.',
    pubDate: 'Wed, 10 Sep 2025 04:00:00 GMT',
    formattedDate: '10 wrz 2025',
    duration: '45 min',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
    audioUrl:
      'https://anchor.fm/s/c72d808/podcast/play/108062583/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-8-9%2F407179299-44100-2-873fb8532aefe.mp3',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'przeprogramowani-e2pfjg3',
    show: 'przeprogramowani',
    showName: 'Przeprogramowani Podcast',
    title: 'Architektura frontendu: Co naprawdę ma znaczenie? Tomasz Ducin, Przeprogramowani ft. Gość',
    description:
      'W rozmowie z Tomaszem Ducinem badamy w jaki sposób architektura wykracza poza konkretne narzędzia, koncentrując się na kluczowych decyzjach kształtujących charakterystykę systemu.',
    pubDate: 'Thu, 10 Oct 2024 12:31:14 GMT',
    formattedDate: '10 paź 2024',
    duration: '1 godz. 16 min',
    link: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
    audioUrl:
      'https://anchor.fm/s/c72d808/podcast/play/92834755/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2024-9-10%2F387850585-44100-2-5c002f764106b.mp3',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
];

const FALLBACK_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    videoId: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains - raport i wnioski po konferencji Air Day Poland 2026',
    description:
      'Czy JetBrains odzyska pozycję w epoce agentów AI? Analizujemy JetBrains Air, fabryki oprogramowania i governance po konferencji Air Day Poland 2026.',
    published: '2026-12-05T18:00:45+00:00',
    formattedDate: '5 gru 2026',
    views: 6143,
    formattedViews: '6,1 tys. wyświetleń',
    thumbnail: 'https://i.ytimg.com/vi/DmD_rZxDIIc/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=DmD_rZxDIIc',
    category: 'ai-agenci',
  },
  {
    videoId: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI - interfejs użytkownika',
    description:
      'Gdzie AI jeszcze nie dowozi? Marcin Czarkowski analizuje dlaczego projektowanie dopracowanego UI dopasowanego do systemu wciąż stanowi kluczowe wyzwanie dla agentów.',
    published: '2026-11-25T16:00:26+00:00',
    formattedDate: '25 lis 2026',
    views: 1815,
    formattedViews: '1,8 tys. wyświetleń',
    thumbnail: 'https://i.ytimg.com/vi/feDrLDT3J4M/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=feDrLDT3J4M',
    category: 'ai-agenci',
  },
  {
    videoId: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    description:
      'Wywiad z Piotrem Nabielcem nagrany na Infoshare Katowice 2026 o produktywności, organizacji pracy i dbaniu o dobrostan zawodowy w erze przyspieszenia AI.',
    published: '2026-11-20T18:00:10+00:00',
    formattedDate: '20 lis 2026',
    views: 3055,
    formattedViews: '3,1 tys. wyświetleń',
    thumbnail: 'https://i.ytimg.com/vi/_fEoLWNME_Q/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=_fEoLWNME_Q',
    category: 'kariera',
  },
  {
    videoId: 'ANeMTAvDlxs',
    title: 'herdr - opanuj stado agentów AI - Claude Code, Codex i Cursor w jednym workflow (Fragment 10xDevs)',
    description:
      'Jeden agent AI potrafi znacząco przyspieszyć pracę programisty. A co jeśli połączysz Claude Code, Codex i Cursor Agent w jednym spójnym workflow?',
    published: '2026-11-04T18:00:09+00:00',
    formattedDate: '4 lis 2026',
    views: 13293,
    formattedViews: '13,3 tys. wyświetleń',
    thumbnail: 'https://i.ytimg.com/vi/ANeMTAvDlxs/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=ANeMTAvDlxs',
    category: '10xdevs',
  },
  {
    videoId: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią twoją pracę',
    description:
      'Wdrażasz Claude Code lub Cursor w zespole, ale toniecie w konfliktach na merge i kolejkach do Code Review? Problem leży głębiej niż w samych promptach.',
    published: '2026-10-26T18:00:08+00:00',
    formattedDate: '26 paź 2026',
    views: 18950,
    formattedViews: '19,0 tys. wyświetleń',
    thumbnail: 'https://i.ytimg.com/vi/TGVtRGHhruM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=TGVtRGHhruM',
    category: 'ai-agenci',
  },
  {
    videoId: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI - wprowadź porządek do projektowego chaosu | 10xDevs',
    description:
      'Agent AI może pracować z Tobą nie tylko nad kodem TypeScript, ale też nad wymaganiami, dokumentacją i modelowaniem domeny biznesowej.',
    published: '2026-09-14T17:11:42+00:00',
    formattedDate: '14 wrz 2026',
    views: 4576,
    formattedViews: '4,6 tys. wyświetleń',
    thumbnail: 'https://i.ytimg.com/vi/wpWX4yI4DgA/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=wpWX4yI4DgA',
    category: '10xdevs',
  },
];

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'PrzeprogramowaniWeb/1.0 (+https://przeprogramowani.pl)' },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getPodcastEpisodes(): Promise<PodcastEpisode[]> {
  const [aiXml, mainXml] = await Promise.all([
    fetchWithTimeout(OPANUJ_AI_RSS),
    fetchWithTimeout(PRZEPROGRAMOWANI_RSS),
  ]);

  const aiEpisodes = aiXml
    ? parsePodcastRss(aiXml, 'opanuj-ai', 'Opanuj.AI Podcast', '/images/podcast-opanuj-ai.jpg', 8)
    : [];
  const mainEpisodes = mainXml
    ? parsePodcastRss(
        mainXml,
        'przeprogramowani',
        'Przeprogramowani Podcast',
        '/images/podcast-przeprogramowani.jpg',
        6
      )
    : [];

  const combined = [...aiEpisodes, ...mainEpisodes];
  if (combined.length === 0) {
    return FALLBACK_PODCAST_EPISODES;
  }

  return combined.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
}

export async function getYouTubeVideos(): Promise<YouTubeVideo[]> {
  const xml = await fetchWithTimeout(YOUTUBE_RSS);
  if (!xml) {
    return FALLBACK_YOUTUBE_VIDEOS;
  }

  const parsed = parseYouTubeRss(xml, 12);
  return parsed.length > 0 ? parsed : FALLBACK_YOUTUBE_VIDEOS;
}
