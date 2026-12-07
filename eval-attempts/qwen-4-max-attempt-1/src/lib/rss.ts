/**
 * Lekki parser feedów RSS 2.0 (podcasty) i Atom (YouTube).
 * Bez zależności zewnętrznych — działa w Node (build) i w skrypcie snapshotów.
 */

export interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  published: string;
  views: number | null;
}

export interface Episode {
  id: string;
  title: string;
  url: string;
  description: string;
  published: string;
  /** Czas trwania w sekundach */
  duration: number | null;
  image: string | null;
}

export interface PodcastChannel {
  title: string;
  description: string;
  image: string | null;
  episodes: Episode[];
}

function decodeEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function tagContent(block: string, tag: string): string | null {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i');
  const match = block.match(re);
  return match ? decodeEntities(match[1].trim()) : null;
}

function tagAttr(block: string, tag: string, attr: string): string | null {
  const re = new RegExp(`<${tag}\\s[^>]*?${attr}="([^"]+)"[^>]*/?>`, 'i');
  const match = block.match(re);
  return match ? decodeEntities(match[1]) : null;
}

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/p>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

function parseDuration(raw: string | null): number | null {
  if (!raw) return null;
  const value = raw.trim();
  if (/^\d+$/.test(value)) return Number(value);
  const parts = value.split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return null;
  return parts.reduce((acc, part) => acc * 60 + part, 0);
}

/** YouTube: feed Atom z kanału (feeds/videos.xml?channel_id=...) */
export function parseYouTubeFeed(xml: string): Video[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const videos: Video[] = [];
  for (const entry of entries) {
    const id = tagContent(entry, 'yt:videoId');
    const title = tagContent(entry, 'title');
    if (!id || !title) continue;
    const url =
      tagAttr(entry, 'link', 'href') ?? `https://www.youtube.com/watch?v=${id}`;
    const thumbnail =
      tagAttr(entry, 'media:thumbnail', 'url') ??
      `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    const published = tagContent(entry, 'published') ?? '';
    const viewsRaw = tagAttr(entry, 'media:statistics', 'views');
    videos.push({
      id,
      title,
      url,
      thumbnail,
      published,
      views: viewsRaw ? Number(viewsRaw) : null,
    });
  }
  return videos;
}

/** Podcasty: RSS 2.0 z itunes:* (Spotify for Creators / anchor.fm) */
export function parsePodcastFeed(xml: string): PodcastChannel {
  const channelBlock = xml.match(/<channel>[\s\S]*<\/channel>/)?.[0] ?? xml;
  const items = channelBlock.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const imageBlock = channelBlock.match(/<image>[\s\S]*?<\/image>/)?.[0] ?? '';
  const channelImage =
    tagAttr(channelBlock, 'itunes:image', 'href') ??
    tagContent(imageBlock, 'url') ??
    null;

  const episodes: Episode[] = [];
  for (const item of items) {
    const title = tagContent(item, 'title');
    if (!title) continue;
    const guid = tagContent(item, 'guid') ?? title;
    const link =
      tagContent(item, 'link') ??
      tagAttr(item, 'enclosure', 'url') ??
      'https://open.spotify.com';
    const rawDescription =
      tagContent(item, 'description') ?? tagContent(item, 'itunes:summary') ?? '';
    const description = truncate(stripHtml(decodeEntities(rawDescription)), 240);
    const published = tagContent(item, 'pubDate') ?? '';
    const duration = parseDuration(tagContent(item, 'itunes:duration'));
    const image = tagAttr(item, 'itunes:image', 'href') ?? channelImage;
    episodes.push({ id: guid, title, url: link, description, published, duration, image });
  }

  return {
    title: tagContent(channelBlock, 'title') ?? '',
    description: truncate(stripHtml(tagContent(channelBlock, 'description') ?? ''), 300),
    image: channelImage,
    episodes,
  };
}