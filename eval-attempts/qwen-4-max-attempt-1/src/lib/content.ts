import {
  parsePodcastFeed,
  parseYouTubeFeed,
  type Episode,
  type PodcastChannel,
  type Video,
} from './rss';
import { FEEDS, type ShowSlug } from './shows';
import videosSnapshot from '../data/videos.json';
import przeprogramowaniSnapshot from '../data/episodes-przeprogramowani.json';
import opanujAiSnapshot from '../data/episodes-opanujai.json';

export { FEEDS, SHOWS, type ShowSlug } from './shows';

const FETCH_TIMEOUT_MS = 10_000;

async function fetchText(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { 'User-Agent': 'PrzeprogramowaniSite/1.0 (+https://przeprogramowani.pl)' },
    });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}

/**
 * Dane pobierane są przy budowaniu strony (SSG). Jeśli feed jest niedostępny,
 * używamy snapshotu z repozytorium, żeby build nigdy się nie wywalił.
 * Snapshoty odświeżysz poleceniem `npm run snapshots`.
 */
export async function getVideos(limit = 12): Promise<Video[]> {
  const xml = await fetchText(FEEDS.youtube);
  const live = xml ? parseYouTubeFeed(xml) : [];
  const source = live.length > 0 ? live : (videosSnapshot as Video[]);
  return source.slice(0, limit);
}

export async function getEpisodes(show: ShowSlug, limit = 12): Promise<Episode[]> {
  const snapshot = (
    show === 'opanujai' ? opanujAiSnapshot : przeprogramowaniSnapshot
  ) as PodcastChannel;
  const xml = await fetchText(
    FEEDS[show === 'opanujai' ? 'podcastOpanujAi' : 'podcastPrzeprogramowani'],
  );
  const live = xml ? parsePodcastFeed(xml) : null;
  const source = live && live.episodes.length > 0 ? live : snapshot;
  return source.episodes.slice(0, limit);
}

export async function getAllEpisodes(limitPerShow = 12): Promise<Record<ShowSlug, Episode[]>> {
  const [opanujai, przeprogramowani] = await Promise.all([
    getEpisodes('opanujai', limitPerShow),
    getEpisodes('przeprogramowani', limitPerShow),
  ]);
  return { opanujai, przeprogramowani };
}