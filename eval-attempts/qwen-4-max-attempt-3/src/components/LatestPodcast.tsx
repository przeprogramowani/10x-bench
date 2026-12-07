import type { Episode } from '../data/podcasts';
import { EpisodeCard } from './cards';

export default function LatestPodcast({ episodes }: { episodes: Episode[] }) {
  return (
    <div className="grid gap-4">
      {episodes.map((episode) => (
        <EpisodeCard key={episode.url} episode={episode} />
      ))}
    </div>
  );
}