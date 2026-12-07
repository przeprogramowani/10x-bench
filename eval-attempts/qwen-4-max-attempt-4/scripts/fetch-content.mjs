#!/usr/bin/env node
/**
 * Pobiera najnowsze treści Przeprogramowanych z publicznych feedów:
 *  - YouTube (kanał @Przeprogramowani) — ostatnie filmy
 *  - Podcast "Przeprogramowani ft. Gość" (RSS/Anchor)
 *  - Podcast "Opanuj.AI" (RSS/Anchor)
 *
 * Wynik trafia do src/data/*.json i jest używany przez strony Astro.
 * Uruchom: npm run refresh
 */
import { XMLParser } from 'fast-xml-parser';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = join(root, 'src', 'data');

const YT_CHANNEL_ID = 'UCb2Y3vMeD6N4WDt5Acw7Arw';
const FEEDS = {
  youtube: `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`,
  przeprogramowani: 'https://anchor.fm/s/c72d808/podcast/rss',
  opanujai: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  removeNSPrefix: true,
  isArray: (name) => ['entry', 'item', 'link'].includes(name),
});

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (PrzeprogramowaniSiteBuilder)' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} dla ${url}`);
  return res.text();
}

function stripHtml(html = '') {
  return String(html)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(text, max = 220) {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

function formatDuration(raw) {
  if (!raw) return null;
  const str = String(raw).trim();
  if (str.includes(':')) {
    const parts = str.split(':').map((p) => p.padStart(2, '0'));
    return parts.length === 2 ? `00:${parts.join(':')}` : parts.join(':');
  }
  const s = Number(str);
  if (!Number.isFinite(s)) return null;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return [h, m, sec].map((n) => String(n).padStart(2, '0')).join(':');
}

async function fetchYouTube() {
  const xml = await fetchText(FEEDS.youtube);
  const feed = parser.parse(xml).feed;
  const entries = (feed.entry ?? []).slice(0, 12);
  return entries.map((e) => {
    const id = String(e.id).replace('yt:video:', '');
    const group = e.group ?? {};
    const views = Number(group.community?.statistics?.['@_views'] ?? 0);
    return {
      id,
      title: stripHtml(e.title),
      url: `https://www.youtube.com/watch?v=${id}`,
      publishedAt: e.published,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      views,
      description: truncate(stripHtml(group.description ?? ''), 200),
    };
  });
}

async function fetchPodcast(key) {
  const xml = await fetchText(FEEDS[key]);
  const channel = parser.parse(xml).rss.channel;
  const items = (channel.item ?? []).slice(0, 8);
  const showImage =
    channel.image?.url ?? channel.image?.['@_href'] ?? null;
  return {
    title: stripHtml(channel.title),
    description: truncate(stripHtml(channel.description), 260),
    feedUrl: FEEDS[key],
    image: showImage,
    episodes: items.map((it) => ({
      title: stripHtml(it.title),
      url: Array.isArray(it.link) ? it.link[0] : it.link,
      publishedAt: new Date(it.pubDate).toISOString(),
      duration: formatDuration(it.duration),
      description: truncate(stripHtml(it.description), 240),
      image: it.image?.['@_href'] ?? showImage,
      audioUrl: it.enclosure?.['@_url'] ?? null,
    })),
  };
}

const [videos, przeprogramowani, opanujai] = await Promise.all([
  fetchYouTube(),
  fetchPodcast('przeprogramowani'),
  fetchPodcast('opanujai'),
]);

await mkdir(dataDir, { recursive: true });
await writeFile(join(dataDir, 'videos.json'), JSON.stringify(videos, null, 2) + '\n');
await writeFile(
  join(dataDir, 'podcasts.json'),
  JSON.stringify(
    {
      fetchedAt: new Date().toISOString(),
      shows: [
        {
          id: 'opanujai',
          name: 'Opanuj.AI Podcast',
          tagline: 'Comiesięczne podsumowanie najważniejszych wydarzeń ze świata AI',
          listeners: '4000+',
          spotifyUrl: 'https://podcasters.spotify.com/pod/show/opanujai',
          ...opanujai,
        },
        {
          id: 'przeprogramowani',
          name: 'Przeprogramowani ft. Gość',
          tagline: 'Rozmowy dla głodnych wiedzy — kariera, architektura i rozwój w IT',
          listeners: '3800+',
          spotifyUrl: 'https://open.spotify.com/show/4qHUZJpeBK8Ij9e2wTVm2o',
          appleUrl: 'https://podcasts.apple.com/pl/podcast/przeprogramowani/id1508387250',
          ...przeprogramowani,
        },
      ],
    },
    null,
    2
  ) + '\n'
);

console.log(`✔ YouTube: ${videos.length} filmów`);
console.log(`✔ Przeprogramowani ft. Gość: ${przeprogramowani.episodes.length} odcinków`);
console.log(`✔ Opanuj.AI: ${opanujai.episodes.length} odcinków`);
console.log(`Dane zapisane w ${dataDir}`);