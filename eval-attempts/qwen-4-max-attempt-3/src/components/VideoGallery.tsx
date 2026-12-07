import { useMemo, useState } from 'react';
import type { Video, VideoKind } from '../data/videos';
import { VideoCard } from './cards';

type Filter = 'all' | VideoKind;

const LABELS: Record<Filter, string> = {
  all: 'Wszystkie',
  video: 'Filmy',
  short: 'Shorts',
};

export default function VideoGallery({ videos }: { videos: Video[] }) {
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(
    () => ({
      all: videos.length,
      video: videos.filter((v) => v.kind === 'video').length,
      short: videos.filter((v) => v.kind === 'short').length,
    }),
    [videos],
  );

  const visible = filter === 'all' ? videos : videos.filter((v) => v.kind === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtruj filmy">
        {(Object.keys(LABELS) as Filter[]).map((key) => {
          const selected = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              aria-pressed={selected}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? 'bg-gradient-to-r from-brand-600 to-glow-500 text-white shadow-lg shadow-brand-600/25'
                  : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {LABELS[key]}
              <span className={`ml-1.5 text-xs font-normal ${selected ? 'text-white/80' : 'text-slate-500'}`}>
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}