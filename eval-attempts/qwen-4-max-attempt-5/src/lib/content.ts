import fallback from '../data/fallback.json';
import { fetchLiveContent, type SiteContent } from './feeds.ts';

let cached: Promise<SiteContent> | undefined;

/**
 * Najnowsze odcinki i filmy — pobierane z feedów RSS/Atom podczas builda.
 * Gdy sieć jest niedostępna, używamy danych zapisanych w src/data/fallback.json
 * (odświeżanych poleceniem `npm run content`). Dzięki temu build zawsze przechodzi.
 */
export function getContent(): Promise<SiteContent> {
  if (!cached) {
    cached = fetchLiveContent().catch((err) => {
      console.warn(
        `[content] Nie udało się pobrać feedów na żywo (${err instanceof Error ? err.message : err}). ` +
          'Używam danych fallback z src/data/fallback.json.',
      );
      return fallback as SiteContent;
    });
  }
  return cached;
}