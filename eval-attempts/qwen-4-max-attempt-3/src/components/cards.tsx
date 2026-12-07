import type { Episode } from '../data/podcasts';
import type { Video } from '../data/videos';
import { formatDate, formatViews } from '../lib/format';

export function EpisodeCard({ episode }: { episode: Episode }) {
  const date = formatDate(episode.date);
  return (
    <a
      href={episode.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex gap-4 p-4 sm:p-5"
    >
      <img
        src={episode.cover}
        alt=""
        loading="lazy"
        width="96"
        height="96"
        className="h-20 w-20 shrink-0 rounded-xl object-cover ring-1 ring-white/10 sm:h-24 sm:w-24"
      />
      <div className="min-w-0 flex-1">
        <h3 className="font-display line-clamp-2 text-base font-semibold text-white transition group-hover:text-brand-200">
          {episode.title}
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
          {date && <span>{date}</span>}
          {date && episode.duration && <span aria-hidden="true">·</span>}
          {episode.duration && (
            <span className="inline-flex items-center gap-1">
              <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm.75-13a.75.75 0 0 0-1.5 0v5c0 .41.34.75.75.75h3.5a.75.75 0 0 0 0-1.5h-2.75V5z"
                  clipRule="evenodd"
                />
              </svg>
              {episode.duration}
            </span>
          )}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
          {episode.description}
        </p>
        <span className="mt-2.5 inline-block text-sm font-semibold text-brand-300 transition group-hover:text-brand-200">
          Słuchaj odcinka →
        </span>
      </div>
    </a>
  );
}

export function VideoCard({ video }: { video: Video }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <div className="relative overflow-hidden">
        <img
          src={video.thumbnail}
          alt=""
          loading="lazy"
          width="480"
          height="360"
          className="aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-night-950/0 transition group-hover:bg-night-950/30">
          <span className="flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-brand-600/90 text-white opacity-0 shadow-lg shadow-brand-600/40 transition group-hover:scale-100 group-hover:opacity-100">
            <svg className="ml-0.5 h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M6.3 2.8A1 1 0 0 0 4.8 3.7v12.6a1 1 0 0 0 1.5.9l10-6.3a1 1 0 0 0 0-1.7l-10-6.4z" />
            </svg>
          </span>
        </div>
        {video.kind === 'short' && (
          <span className="chip absolute top-3 left-3 bg-night-950/80 text-glow-400 ring-1 ring-glow-500/40 backdrop-blur">
            Shorts
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display line-clamp-2 text-base font-semibold text-white transition group-hover:text-brand-200">
          {video.title}
        </h3>
        <p className="mt-auto flex flex-wrap items-center gap-x-2 pt-3 text-xs text-slate-500">
          <span>{formatDate(video.published)}</span>
          {video.views > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{formatViews(video.views)}</span>
            </>
          )}
        </p>
      </div>
    </a>
  );
}