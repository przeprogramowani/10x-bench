/**
 * Odświeża snapshoty feedów (fallback na wypadek niedostępności sieci przy buildzie).
 * Użycie: npm run snapshots
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { parsePodcastFeed, parseYouTubeFeed } from '../src/lib/rss.ts';

const FEEDS = {
  youtube: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCb2Y3vMeD6N4WDt5Acw7Arw',
  przeprogramowani: 'https://anchor.fm/s/c72d808/podcast/rss',
  opanujai: 'https://anchor.fm/s/e2cb03d0/podcast/rss',
};

const LIMIT = 15;

async function fetchText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} dla ${url}`);
  return res.text();
}

const dataDir = new URL('../src/data/', import.meta.url);
await mkdir(dataDir, { recursive: true });

const [ytXml, ppXml, aiXml] = await Promise.all([
  fetchText(FEEDS.youtube),
  fetchText(FEEDS.przeprogramowani),
  fetchText(FEEDS.opanujai),
]);

const videos = parseYouTubeFeed(ytXml).slice(0, LIMIT);
const pp = parsePodcastFeed(ppXml);
const ai = parsePodcastFeed(aiXml);
pp.episodes = pp.episodes.slice(0, LIMIT);
ai.episodes = ai.episodes.slice(0, LIMIT);

await writeFile(new URL('videos.json', dataDir), JSON.stringify(videos, null, 2) + '\n');
await writeFile(
  new URL('episodes-przeprogramowani.json', dataDir),
  JSON.stringify(pp, null, 2) + '\n',
);
await writeFile(new URL('episodes-opanujai.json', dataDir), JSON.stringify(ai, null, 2) + '\n');

console.log(
  `Zapisano snapshoty: ${videos.length} filmów, ${pp.episodes.length} odcinków Przeprogramowani, ${ai.episodes.length} odcinków Opanuj.AI`,
);