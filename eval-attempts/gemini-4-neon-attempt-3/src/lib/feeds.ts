import { SITE } from '../data/site';

export interface PodcastEpisode {
  id: string;
  title: string;
  show: 'opanuj-ai' | 'przeprogramowani';
  showLabel: string;
  publishedAt: string;
  publishedLabel: string;
  duration: string;
  description: string;
  url: string;
  coverImage: string;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  publishedLabel: string;
  views: number;
  viewsLabel: string;
  description: string;
  thumbnail: string;
  url: string;
  category: 'AI & Agenci' | '10xDevs' | 'Kariera & Wywiady';
}

const POLISH_MONTHS = [
  'sty',
  'lut',
  'mar',
  'kwi',
  'maj',
  'cze',
  'lip',
  'sie',
  'wrz',
  'paź',
  'lis',
  'gru',
];

function formatPolishDate(dateInput: string): string {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return dateInput;
  return `${d.getDate()} ${POLISH_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function formatViews(views: number): string {
  if (!Number.isFinite(views) || views <= 0) return 'Nowy film';
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1).replace('.', ',')} tys. wyświetleń`;
  }
  return `${views} wyświetleń`;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\u00a0/g, ' ');
}

function stripTagsAndTruncate(raw: string, maxLen = 220): string {
  const clean = decodeHtmlEntities(raw)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).replace(/\s+\S*$/, '')}…`;
}

function formatDuration(raw?: string): string {
  if (!raw) return '—';
  const trimmed = raw.trim();
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(trimmed)) {
    return trimmed;
  }
  const seconds = Number.parseInt(trimmed, 10);
  if (!Number.isFinite(seconds)) return trimmed;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function inferVideoCategory(title: string): YouTubeVideo['category'] {
  const lower = title.toLowerCase();
  if (lower.includes('10xdevs') || lower.includes('herdr') || lower.includes('event storming') || lower.includes('demo day')) {
    return '10xDevs';
  }
  if (lower.includes('gość') || lower.includes('wypalenie') || lower.includes('brakuje') || lower.includes('kiedyś')) {
    return 'Kariera & Wywiady';
  }
  return 'AI & Agenci';
}

export const FALLBACK_PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'e3t07jj',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    show: 'opanuj-ai',
    showLabel: 'Opanuj.AI Podcast',
    publishedAt: '2026-11-25T17:00:00Z',
    publishedLabel: '25 lis 2026',
    duration: '00:20:55',
    description:
      'Wywiad nagrany podczas Infoshare Katowice 2026 z Piotrem Nabielcem — specjalistą produktywności, dobrostanu zawodowego i organizacji pracy. Jak korzystać z potencjału AI bez ryzyka wypalenia?',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Produktywno-czy-wypalenie---jak-AI-wpywa-na-specjalistw-IT--Go-Piotr-Nabielec-e3t07jj',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'e3rv01l',
    title: 'AI nie zastępuje myślenia o kodzie (na szczęście) | Opanuj.AI',
    show: 'opanuj-ai',
    showLabel: 'Opanuj.AI Podcast',
    publishedAt: '2026-11-13T06:00:00Z',
    publishedLabel: '13 lis 2026',
    duration: '00:52:42',
    description:
      'Czy programowanie z AI oznacza, że programiści nie muszą już czytać kodu? Rozprawiamy się z wizją bezobsługowego kodowania agentowego na przykładzie głośnych wdrożeń i decyzji architektonicznych.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/AI-nie-zastpuje-mylenia-o-kodzie-na-szczcie--Opanuj-AI-e3rv01l',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'e3rdu6q',
    title: 'Jak Pracują Zespoły AI-Native | Opanuj AI',
    show: 'opanuj-ai',
    showLabel: 'Opanuj.AI Podcast',
    publishedAt: '2026-10-30T15:28:26Z',
    publishedLabel: '30 paź 2026',
    duration: '01:01:21',
    description:
      'Co się dzieje z pracą programisty, kiedy kod powstaje szybciej, niż człowiek jest w stanie go przeczytać? Sprawdzamy, jak zespoły inżynierskie przeprojektowują SDLC pod kątem agentów AI.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Jak-Pracuj-Zespoy-AI-Native--Opanuj-AI-e3rdu6q',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'e3qabdr',
    title: 'Buduj z AI - dla siebie i w firmie | Gość: Mateusz Wróbel | Opanuj.AI',
    show: 'opanuj-ai',
    showLabel: 'Opanuj.AI Podcast',
    publishedAt: '2026-10-11T16:00:00Z',
    publishedLabel: '11 paź 2026',
    duration: '01:45:00',
    description:
      'Mateusz Wróbel (Senior Software Engineer w Trivago) z 16-letnim doświadczeniem opowiada o codziennej pracy z agentami AI od ticketu aż po produkcję oraz budowaniu własnych projektów z LLM.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Buduj-z-AI---dla-siebie-i-w-firmie--Go-Mateusz-Wrbel--Opanuj-AI-e3qabdr',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'e3pn4mj',
    title: 'Plan mode to przeszłość - planowanie wręcz przeciwnie | Opanuj.AI',
    show: 'opanuj-ai',
    showLabel: 'Opanuj.AI Podcast',
    publishedAt: '2026-10-01T15:41:00Z',
    publishedLabel: '1 paź 2026',
    duration: '01:14:11',
    description:
      'Kiedy Dolina Krzemowa ogłasza koniec plan mode, my pokazujemy, dlaczego dobre planowanie pracy z modelami językowymi nigdy nie było ważniejsze dla jakości kodu.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Plan-mode-to-przeszo---planowanie-wrcz-przeciwnie--nowy-cookie-banner-epoki-AI--Opanuj-AI-e3pn4mj',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'e3o9hpt',
    title: 'Kod nie jest już wąskim gardłem. Nadchodzi AI-Native SDLC | Opanuj.AI',
    show: 'opanuj-ai',
    showLabel: 'Opanuj.AI Podcast',
    publishedAt: '2026-09-03T10:00:50Z',
    publishedLabel: '3 wrz 2026',
    duration: '01:32:30',
    description:
      'Co trzeba zmienić w wytwarzaniu oprogramowania, kiedy samo pisanie kodu przestaje być najdroższym etapem? Omawiamy AI-Native SDLC i rolę inżyniera w nowym cyklu dostarczania.',
    url: 'https://podcasters.spotify.com/pod/show/opanujai/episodes/Kod-nie-jest-ju-wskim-gardem--Nadchodzi-AI-Native-SDLC--Opanuj-AI-e3o9hpt',
    coverImage: '/images/podcast-opanuj-ai.jpg',
  },
  {
    id: 'e38lmlo',
    title: 'Programista vs. Angielski: Od strachu do sukcesu, Wiktoria Sitko | Przeprogramowani ft. Gość',
    show: 'przeprogramowani',
    showLabel: 'Przeprogramowani ft. Gość',
    publishedAt: '2025-09-25T04:00:00Z',
    publishedLabel: '25 wrz 2025',
    duration: '00:33:45',
    description:
      'W rozmowie z Wiktorią Sitko omawiamy największe bariery językowe programistów, dlaczego tradycyjne metody nauki zawodzą w IT i jak skutecznie przełamać strach przed mówieniem.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Programista-vs--Angielski-Od-strachu-do-sukcesu--Wiktoria-Sitko--Przeprogramowani-ft--Go-e38lmlo',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'e380adn',
    title: 'O dojrzewaniu zawodowym programisty, Wojciech Trawiński | Przeprogramowani ft. Gość',
    show: 'przeprogramowani',
    showLabel: 'Przeprogramowani ft. Gość',
    publishedAt: '2025-09-10T04:00:00Z',
    publishedLabel: '10 wrz 2025',
    duration: '00:45:56',
    description:
      'Wojciech Trawiński (Senior Software Engineer w XTB) opowiada o drodze od entuzjasty kodu do dojrzałego inżyniera, oddzielaniu ego od pracy i tym, co naprawdę napędza karierę w IT.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/O-dojrzewaniu-zawodowym-programisty--Wojciech-Trawiski--Przeprogramowani-ft--Go-e380adn',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'e2pfjg3',
    title: 'Architektura frontendu: Co naprawdę ma znaczenie? Tomasz Ducin, Przeprogramowani ft. Gość',
    show: 'przeprogramowani',
    showLabel: 'Przeprogramowani ft. Gość',
    publishedAt: '2024-10-10T12:31:14Z',
    publishedLabel: '10 paź 2024',
    duration: '01:16:44',
    description:
      'W rozmowie z Tomaszem Ducinem badamy, w jaki sposób architektura wykracza poza konkretne frameworki i skupia się na kluczowych decyzjach kształtujących długowieczność systemu.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Architektura-frontendu-Co-naprawd-ma-znaczenie--Tomasz-Ducin--Przeprogramowani-ft--Go-e2pfjg3',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'e2nepgm',
    title: 'Co nowego w TypeScript? Zmiany w języku i nasze plany konferencyjne (LIVE YT)',
    show: 'przeprogramowani',
    showLabel: 'Przeprogramowani ft. Gość',
    publishedAt: '2024-08-21T14:07:33Z',
    publishedLabel: '21 sie 2024',
    duration: '01:36:34',
    description:
      'Zapis sesji LIVE Q&A poświęconej nowościom w języku TypeScript, kulisom szkolenia Opanuj TypeScript oraz planom konferencyjnym i społecznościowym Przeprogramowanych.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Co-nowego-w-TypeScript--Zmiany-w-jzyku-i-nasze-plany-konferencyjne-LIVE-YT-e2nepgm',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'e2kqhp6',
    title: 'No-code i Low-code - przyszłość tworzenia aplikacji? | Kamil Tarczyński',
    show: 'przeprogramowani',
    showLabel: 'Przeprogramowani ft. Gość',
    publishedAt: '2024-06-13T04:00:00Z',
    publishedLabel: '13 cze 2024',
    duration: '00:36:31',
    description:
      'Kamil Tarczyński (Co-founder i CTO havenocode) opowiada o potencjale, ograniczeniach i realnych wdrożeniach platform no-code oraz low-code w projektach biznesowych.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/No-code-i-Low-code---przyszo-tworzenia-aplikacji---Kamil-Tarczyski---Przeprogramowani-ft--Go-e2kqhp6',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
  {
    id: 'e2kj935',
    title: 'Nauka nowoczesnego frontendu | Paweł Gnat - Przeprogramowani ft. Gość',
    show: 'przeprogramowani',
    showLabel: 'Przeprogramowani ft. Gość',
    publishedAt: '2024-06-06T19:02:08Z',
    publishedLabel: '6 cze 2024',
    duration: '00:42:11',
    description:
      'Paweł Gnat, który przebranżowił się do IT z budownictwa, dzieli się swoją ścieżką nauki i doświadczeniami z pierwszej edycji programu Opanuj Frontend: AI Edition.',
    url: 'https://podcasters.spotify.com/pod/show/przeprogramowani/episodes/Nauka-nowoczesnego-frontendu--Pawe-Gnat---Przeprogramowani-ft--Go-e2kj935',
    coverImage: '/images/podcast-przeprogramowani.jpg',
  },
];

export const FALLBACK_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'DmD_rZxDIIc',
    title: 'Co dalej z JetBrains - raport i wnioski po konferencji Air Day Poland 2026',
    publishedAt: '2026-12-05T18:00:45Z',
    publishedLabel: '5 gru 2026',
    views: 6137,
    viewsLabel: '6,1 tys. wyświetleń',
    description:
      'Czy JetBrains odzyska pozycję w epoce agentów AI? Relacja i wnioski z konferencji Air Day Poland — JetBrains Air, fabryki oprogramowania i governance.',
    thumbnail: 'https://i.ytimg.com/vi/DmD_rZxDIIc/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=DmD_rZxDIIc',
    category: 'AI & Agenci',
  },
  {
    id: 'feDrLDT3J4M',
    title: 'Wyzwanie przy programowaniu z AI - interfejs użytkownika',
    publishedAt: '2026-11-25T16:00:26Z',
    publishedLabel: '25 lis 2026',
    views: 1815,
    viewsLabel: '1,8 tys. wyświetleń',
    description:
      'Gdzie agenci AI wciąż potrzebują wsparcia człowieka? Marcin Czarkowski analizuje, dlaczego unikalny, dopracowany UI nadal pozostaje jednym z największych wyzwań.',
    thumbnail: 'https://i.ytimg.com/vi/feDrLDT3J4M/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=feDrLDT3J4M',
    category: 'AI & Agenci',
  },
  {
    id: 'ZCP_hpvwndE',
    title: 'Czego brakuje programiście zakochanemu w AI?',
    publishedAt: '2026-11-23T12:36:44Z',
    publishedLabel: '23 lis 2026',
    views: 1679,
    viewsLabel: '1,7 tys. wyświetleń',
    description:
      'Czy przegięliśmy z adopcją AI? Rozmowa z Piotrem Nabielcem o umiejętności odpuszczania, higienie pracy i pułapce niekończącej się optymalizacji.',
    thumbnail: 'https://i.ytimg.com/vi/ZCP_hpvwndE/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=ZCP_hpvwndE',
    category: 'Kariera & Wywiady',
  },
  {
    id: '_fEoLWNME_Q',
    title: 'Produktywność czy wypalenie - jak AI wpływa na specjalistów IT | Gość: Piotr Nabielec',
    publishedAt: '2026-11-20T18:00:10Z',
    publishedLabel: '20 lis 2026',
    views: 3055,
    viewsLabel: '3,1 tys. wyświetleń',
    description:
      'Wywiad z Infoshare Katowice 2026 o tym, jak korzystać z potencjału Generative AI w codziennej pracy, jednocześnie dbając o energię i dobrostan zawodowy.',
    thumbnail: 'https://i.ytimg.com/vi/_fEoLWNME_Q/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=_fEoLWNME_Q',
    category: 'Kariera & Wywiady',
  },
  {
    id: 'ANeMTAvDlxs',
    title: 'herdr - opanuj stado agentów AI - Claude Code, Codex i Cursor w jednym workflow (Fragment 10xDevs)',
    publishedAt: '2026-11-04T18:00:09Z',
    publishedLabel: '4 lis 2026',
    views: 13293,
    viewsLabel: '13,3 tys. wyświetleń',
    description:
      'Jak skoordynować równoległą pracę wielu agentów AI — Claude Code, Codex i Cursor Agent — w jednym uporządkowanym procesie programistycznym.',
    thumbnail: 'https://i.ytimg.com/vi/ANeMTAvDlxs/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=ANeMTAvDlxs',
    category: '10xDevs',
  },
  {
    id: 'TGVtRGHhruM',
    title: 'GIT i Code Review to przeszłość? Jak Agenci AI zmienią twoją pracę',
    publishedAt: '2026-10-26T18:00:08Z',
    publishedLabel: '26 paź 2026',
    views: 18950,
    viewsLabel: '19,0 tys. wyświetleń',
    description:
      'Konflikty na merge’ach i gigantyczne kolejki do Code Review po wdrożeniu agentów AI? Wyjaśniamy, dlaczego problem leży w procesie, a nie w promptach.',
    thumbnail: 'https://i.ytimg.com/vi/TGVtRGHhruM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=TGVtRGHhruM',
    category: 'AI & Agenci',
  },
  {
    id: 'Qc7lAZeNXt8',
    title: 'Jak testować AI i ufać wynikom benchmarków?',
    publishedAt: '2026-10-12T19:35:16Z',
    publishedLabel: '12 paź 2026',
    views: 1720,
    viewsLabel: '1,7 tys. wyświetleń',
    description:
      'Jak rzetelnie oceniać modele językowe na prawdziwych zadaniach programistycznych zamiast opierać się na marketingowych wykresach.',
    thumbnail: 'https://i.ytimg.com/vi/Qc7lAZeNXt8/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=Qc7lAZeNXt8',
    category: 'AI & Agenci',
  },
  {
    id: 'wpWX4yI4DgA',
    title: 'Event Storming z Agentem AI - wprowadź porządek do projektowego chaosu | 10xDevs',
    publishedAt: '2026-09-14T17:11:42Z',
    publishedLabel: '14 wrz 2026',
    views: 4576,
    viewsLabel: '4,6 tys. wyświetleń',
    description:
      'Praktyczny pokaz współpracy z agentem AI nad modelowaniem domeny, wymaganiami, architekturą i dokumentacją techniczną projektu.',
    thumbnail: 'https://i.ytimg.com/vi/wpWX4yI4DgA/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=wpWX4yI4DgA',
    category: '10xDevs',
  },
  {
    id: 'kvvQ-W66VHM',
    title: 'Chmurowe AI to koniec lokalnego developmentu? | 10xDevs Demo Day',
    publishedAt: '2026-09-13T17:42:57Z',
    publishedLabel: '13 wrz 2026',
    views: 3798,
    viewsLabel: '3,8 tys. wyświetleń',
    description:
      'Dyskusja z 10xDevs Demo Day o przyszłości środowisk chmurowych, agentów działających w tle oraz roli lokalnego warsztatu programisty.',
    thumbnail: 'https://i.ytimg.com/vi/kvvQ-W66VHM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=kvvQ-W66VHM',
    category: '10xDevs',
  },
  {
    id: '8cHXeQN2tQw',
    title: 'AI w dużych firmach VS social media | 10xDevs Demo Day',
    publishedAt: '2026-09-12T11:02:04Z',
    publishedLabel: '12 wrz 2026',
    views: 2595,
    viewsLabel: '2,6 tys. wyświetleń',
    description:
      'Shared AI-Registry i realia wdrażania narzędzi AI w organizacjach enterprise — dlaczego sukces nie zależy od sporu Codex vs Claude.',
    thumbnail: 'https://i.ytimg.com/vi/8cHXeQN2tQw/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=8cHXeQN2tQw',
    category: '10xDevs',
  },
];

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Przeprogramowani-Astro-Builder/1.0',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

function parsePodcastRss(
  xml: string,
  show: PodcastEpisode['show'],
  showLabel: string,
  coverImage: string,
  limit = 6,
): PodcastEpisode[] {
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, limit);
  const episodes: PodcastEpisode[] = [];

  for (const match of items) {
    const block = match[1];
    const titleRaw = (block.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    const pubRaw = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1];
    const durRaw = (block.match(/<itunes:duration>([\s\S]*?)<\/itunes:duration>/) || [])[1];
    const linkRaw = (block.match(/<link>([\s\S]*?)<\/link>/) || [])[1];
    const descRaw = (block.match(/<description>([\s\S]*?)<\/description>/) || [])[1];
    const guidRaw = (block.match(/<guid[^>]*>([\s\S]*?)<\/guid>/) || [])[1];

    if (!titleRaw || !linkRaw) continue;

    const publishedAt = pubRaw ? new Date(pubRaw.trim()).toISOString() : new Date().toISOString();
    episodes.push({
      id: (guidRaw || linkRaw).replace(/[^a-zA-Z0-9_-]/g, '').slice(-24),
      title: decodeHtmlEntities(titleRaw).trim(),
      show,
      showLabel,
      publishedAt,
      publishedLabel: formatPolishDate(publishedAt),
      duration: formatDuration(durRaw),
      description: stripTagsAndTruncate(descRaw || '', 230),
      url: linkRaw.trim(),
      coverImage,
    });
  }

  return episodes;
}

export async function getPodcastEpisodes(): Promise<PodcastEpisode[]> {
  try {
    const [opanujXml, przeprogramowaniXml] = await Promise.all([
      fetchWithTimeout(SITE.links.rssOpanujAI),
      fetchWithTimeout(SITE.links.rssPrzeprogramowani),
    ]);

    const opanujEpisodes = parsePodcastRss(
      opanujXml,
      'opanuj-ai',
      'Opanuj.AI Podcast',
      '/images/podcast-opanuj-ai.jpg',
      6,
    );
    const guestEpisodes = parsePodcastRss(
      przeprogramowaniXml,
      'przeprogramowani',
      'Przeprogramowani ft. Gość',
      '/images/podcast-przeprogramowani.jpg',
      6,
    );

    const combined = [...opanujEpisodes, ...guestEpisodes].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

    return combined.length >= 6 ? combined : FALLBACK_PODCAST_EPISODES;
  } catch {
    return FALLBACK_PODCAST_EPISODES;
  }
}

export async function getYouTubeVideos(limit = 12): Promise<YouTubeVideo[]> {
  const channelId = 'UCb2Y3vMeD6N4WDt5Acw7Arw';
  try {
    const xml = await fetchWithTimeout(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
    );
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, limit);
    const videos: YouTubeVideo[] = [];

    for (const match of entries) {
      const entry = match[1];
      const id = (entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1]?.trim();
      const titleRaw = (entry.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
      const pubRaw = (entry.match(/<published>(.*?)<\/published>/) || [])[1]?.trim();
      const viewsRaw = (entry.match(/views="(\d+)"/) || [])[1];
      const descRaw = (entry.match(/<media:description>([\s\S]*?)<\/media:description>/) || [])[1];

      if (!id || !titleRaw) continue;

      const title = decodeHtmlEntities(titleRaw).trim();
      const views = Number.parseInt(viewsRaw || '0', 10) || 0;
      const publishedAt = pubRaw || new Date().toISOString();

      videos.push({
        id,
        title,
        publishedAt,
        publishedLabel: formatPolishDate(publishedAt),
        views,
        viewsLabel: formatViews(views),
        description:
          stripTagsAndTruncate(descRaw || '', 210) ||
          'Materiał wideo z kanału Przeprogramowani — praktyczna wiedza o nowoczesnym programowaniu i AI.',
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        url: `https://www.youtube.com/watch?v=${id}`,
        category: inferVideoCategory(title),
      });
    }

    return videos.length >= 6 ? videos : FALLBACK_YOUTUBE_VIDEOS;
  } catch {
    return FALLBACK_YOUTUBE_VIDEOS;
  }
}
