import { useState } from 'react';
import type { Video } from '../data/videos';
import { formatDate, formatViews } from '../lib/format';

export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`;
  const thumb = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;

  return (
    <article className="card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-ember-400/40 hover:shadow-xl hover:shadow-ember-500/5">
      <div className="relative aspect-video overflow-hidden bg-night-800">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <a
            href={watchUrl}
            onClick={(e) => {
              e.preventDefault();
              setPlaying(true);
            }}
            aria-label={`Odtwórz film: ${video.title}`}
            className="absolute inset-0 block"
          >
            <img
              src={thumb}
              alt=""
              loading="eager"
              decoding="async"
              width={480}
              height={360}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-linear-to-t from-night-950/60 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-ember-500 text-night-950 shadow-xl shadow-ember-500/30 transition-transform duration-300 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z" />
                </svg>
              </span>
            </span>
          </a>
        )}
      </div>
      <div className="p-5">
        <h3 className="line-clamp-2 min-h-[2.75rem] text-sm font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-ember-300 sm:text-base">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer">
            {video.title}
          </a>
        </h3>
        <p className="mt-2.5 flex items-center gap-2 font-mono text-[11px] text-zinc-500">
          <span>{formatDate(video.published)}</span>
          <span aria-hidden="true">·</span>
          <span>{formatViews(video.views)} wyświetleń</span>
        </p>
      </div>
    </article>
  );
}