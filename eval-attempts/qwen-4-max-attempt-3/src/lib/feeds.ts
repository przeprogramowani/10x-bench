import { XMLParser } from 'fast-xml-parser';
import { OPANUJ_AI_SNAPSHOT, type Episode } from '../data/podcasts';
import { VIDEOS_SNAPSHOT, YT_FEED_URL, type Video } from '../data/videos';

/**
 * Dane odświeżane przy każdym buildzie (RSS YouTube + RSS podcastu Opanuj.AI).
 * Gdy sieć zawiedzie, build korzysta z lokalnej migawki — strona zawsze się zbuduje.
 */

const OPANUJ_AI_RSS = 'https://anchor.fm/s/e2cb03d0/podcast/rss';
const FETCH_TIMEOUT_MS = 8000;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  trimValues: true,
});

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; PrzeprogramowaniSite/1.0)' },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerpt(text: string, max = 200): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max)}…`;
}

function toArray<T>(value: T | T[] | undefined): T[] {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

/* ---------------- YouTube ---------------- */

let videosPromise: Promise<Video[]> | undefined;

export function getYouTubeVideos(): Promise<Video[]> {
  videosPromise ??= loadYouTubeVideos();
  return videosPromise;
}

async function loadYouTubeVideos(): Promise<Video[]> {
  const xml = await fetchText(YT_FEED_URL);
  if (!xml) return VIDEOS_SNAPSHOT;

  try {
    const feed = parser.parse(xml)?.feed;
    const entries = toArray(feed?.entry);
    if (entries.length === 0) return VIDEOS_SNAPSHOT;

    const videos: Video[] = entries.map((entry: any) => {
      const id: string = entry['yt:videoId'];
      const link: string =
        toArray(entry.link).find((l: any) => l['@_rel'] === 'alternate')?.['@_href'] ??
        `https://www.youtube.com/watch?v=${id}`;
      const group = entry['media:group'] ?? {};
      const views = Number(group['media:community']?.['media:statistics']?.['@_views'] ?? 0);
      return {
        id,
        title: String(entry.title ?? group['media:title'] ?? ''),
        published: String(entry.published ?? '').slice(0, 10),
        url: link,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        views,
        kind: link.includes('/shorts/') ? 'short' : 'video',
      };
    });

    return videos.sort((a, b) => b.published.localeCompare(a.published));
  } catch {
    return VIDEOS_SNAPSHOT;
  }
}

/* ---------------- Podcast Opanuj.AI ---------------- */

let episodesPromise: Promise<Episode[]> | undefined;

export function getOpanujEpisodes(limit = 6): Promise<Episode[]> {
  episodesPromise ??= loadOpanujEpisodes();
  return episodesPromise.then((episodes) => episodes.slice(0, limit));
}

async function loadOpanujEpisodes(): Promise<Episode[]> {
  const xml = await fetchText(OPANUJ_AI_RSS);
  if (!xml) return OPANUJ_AI_SNAPSHOT;

  try {
    const channel = parser.parse(xml)?.rss?.channel;
    const items = toArray(channel?.item);
    if (items.length === 0) return OPANUJ_AI_SNAPSHOT;

    const episodes: Episode[] = items.map((item: any) => ({
      title: String(item.title ?? ''),
      show: 'opanuj-ai',
      date: item.pubDate ? new Date(item.pubDate).toISOString().slice(0, 10) : '',
      duration: String(item['itunes:duration'] ?? ''),
      description: excerpt(stripHtml(String(item.description ?? ''))),
      url: String(item.link ?? 'https://opanuj.ai/podcast'),
      cover: '/img/podcast/opanuj-ai.jpg',
    }));

    return episodes.sort((a, b) => b.date.localeCompare(a.date));
  } catch {
    return OPANUJ_AI_SNAPSHOT;
  }
}