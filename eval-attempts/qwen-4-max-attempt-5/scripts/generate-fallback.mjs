// Odświeża dane fallback (src/data/fallback.json) z feedów RSS/Atom.
// Uruchom: npm run content
import { writeFile } from 'node:fs/promises';
import { fetchLiveContent } from '../src/lib/feeds.ts';

const content = await fetchLiveContent();
const target = new URL('../src/data/fallback.json', import.meta.url);
await writeFile(target, JSON.stringify(content, null, 2) + '\n', 'utf8');
console.log(
  `Zapisano ${content.episodes.length} odcinków i ${content.videos.length} filmów do src/data/fallback.json`,
);