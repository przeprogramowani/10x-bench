import { useCallback, useEffect, useState } from 'react';
import type { Video } from '../lib/rss';
import { formatDate, formatViews } from '../lib/format';

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" />
    </svg>
  );
}

export default function VideoGrid({ videos }: { videos: Video[] }) {
  const [active, setActive] = useState<Video | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => {
          const views = formatViews(video.views);
          return (
            <article
              key={video.id}
              className="card-surface group overflow-hidden transition hover:-translate-y-1 hover:border-brand-500/40"
            >
              <button
                type="button"
                onClick={() => setActive(video)}
                className="focus-ring block w-full text-left"
                aria-label={`Odtwórz film: ${video.title}`}
              >
                <div className="relative aspect-video overflow-hidden bg-ink-700">
                  <img
                    src={video.thumbnail}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-ink-950/30 opacity-0 transition group-hover:opacity-100">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-600/90 shadow-lg shadow-brand-600/40">
                      <PlayIcon className="ml-1 h-6 w-6 text-white" />
                    </span>
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug text-white transition group-hover:text-brand-300">
                    {video.title}
                  </h3>
                  <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                    <time dateTime={video.published}>{formatDate(video.published)}</time>
                    {views && <span aria-hidden="true">·</span>}
                    {views && <span>{views}</span>}
                  </p>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                {active.title}
              </h3>
              <button
                type="button"
                onClick={close}
                aria-label="Zamknij odtwarzacz"
                className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/10"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl shadow-brand-600/20">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <p className="mt-3 text-center text-sm text-slate-400">
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded font-medium text-brand-300 hover:text-brand-400"
              >
                Obejrzyj na YouTube ↗
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}