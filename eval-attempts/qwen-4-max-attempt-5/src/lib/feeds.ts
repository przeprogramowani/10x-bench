import { XMLParser } from 'fast-xml-parser';

export interface Episode {
  show: 'opanuj-ai' | 'ft-gosc';
  title: string;
  link: string;
  date: string; // ISO
  duration: string;
  description: string;
  image: string;
}

export interface Video {
  id: string;
  title: string;
  link: string;
  published: string; // ISO
  thumbnail: string;
  views: number;
  description: string;
}

export interface SiteContent {
  fetchedAt: string;
  episodes: Episode[];
  videos: Video[];
}

export const FEEDS = {
  youtube:
    'https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw',
  opanujAi: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
  ftGosc: 'https://anchor.fm/s/c72d808/podcast/rss',
} as const;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  removeNSPrefix: false,
  trimValues: true,
});

async function fetchText(url: string, timeoutMs = 10_000): Promise<string> {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PrzeprogramowaniSite/1.0)' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} dla ${url}`);
  return res.text();
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

function toArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

export function parsePodcastFeed(
  xml: string,
  show: Episode['show'],
  fallbackImage: string,
  limit = 8,
): Episode[] {
  const doc = parser.parse(xml);
  const channel = doc?.rss?.channel;
  if (!channel) throw new Error('Nieprawidłowy feed RSS podcastu');
  const channelImage: string =
    channel['itunes:image']?.['@_href'] ?? channel.image?.url ?? fallbackImage;

  return toArray(channel.item)
    .slice(0, limit)
    .map((item: any): Episode => {
      const rawDescription =
        item['itunes:summary'] ?? item.description ?? item['content:encoded'] ?? '';
      const pubDate = item.pubDate ? new Date(item.pubDate) : new Date(0);
      return {
        show,
        title: stripHtml(String(item.title ?? 'Odcinek')),
        link: String(item.link ?? ''),
        date: pubDate.toISOString(),
        duration: String(item['itunes:duration'] ?? ''),
        description: truncate(stripHtml(String(rawDescription)), 220),
        image: item['itunes:image']?.['@_href'] ?? channelImage,
      };
    });
}

export function parseYoutubeFeed(xml: string, limit = 12): Video[] {
  const doc = parser.parse(xml);
  const feed = doc?.feed;
  if (!feed) throw new Error('Nieprawidłowy feed Atom YouTube');

  return toArray(feed.entry)
    .slice(0, limit)
    .map((entry: any): Video => {
      const id = String(entry['yt:videoId'] ?? '').trim();
      const group = entry['media:group'] ?? {};
      const stats = group['media:community']?.['media:statistics'];
      const link =
        toArray(entry.link).find((l: any) => l?.['@_rel'] === 'alternate')?.['@_href'] ??
        `https://www.youtube.com/watch?v=${id}`;
      return {
        id,
        title: stripHtml(String(entry.title ?? 'Film')),
        link: String(link),
        published: entry.published ? new Date(entry.published).toISOString() : '',
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        views: Number(stats?.['@_views'] ?? 0),
        description: truncate(stripHtml(String(group['media:description'] ?? '')), 200),
      };
    });
}

/** Pobiera najnowsze treści z sieci. Rzuca wyjątkiem przy błędzie — wołający decyduje o fallbacku. */
export async function fetchLiveContent(): Promise<SiteContent> {
  const [ytXml, oaiXml, goscXml] = await Promise.all([
    fetchText(FEEDS.youtube),
    fetchText(FEEDS.opanujAi),
    fetchText(FEEDS.ftGosc),
  ]);

  return {
    fetchedAt: new Date().toISOString(),
    videos: parseYoutubeFeed(ytXml, 12),
    episodes: [
      ...parsePodcastFeed(oaiXml, 'opanuj-ai', '/img/podcast/opanuj-ai.jpg', 8),
      ...parsePodcastFeed(goscXml, 'ft-gosc', '/img/podcast/ft-gosc.jpg', 8),
    ],
  };
}