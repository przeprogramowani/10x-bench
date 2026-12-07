import { useEffect, useRef, useState } from 'react';
import type { Video } from '../lib/feeds.ts';
import { formatDate, formatViews } from '../lib/site.ts';

interface Props {
  videos: Video[];
}

export default function VideoGrid({ videos }: Props) {
  const [active, setActive] = useState<Video | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => setActive(video)}
              aria-label={`Odtwórz film: ${video.title}`}
              className="card-surface focus-ring group block w-full overflow-hidden text-left transition hover:border-brand-500/40 hover:bg-ink-850"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt=""
                  loading="lazy"
                  width="480"
                  height="360"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition group-hover:opacity-100">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 shadow-lg shadow-brand-500/40">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </div>
              <div className="p-4">
                <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug text-white transition group-hover:text-brand-300">
                  {video.title}
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  <time dateTime={video.published}>{formatDate(video.published)}</time>
                  {video.views > 0 && <> · {formatViews(video.views)}</>}
                </p>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-90 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div className="w-full max-w-4xl">
            <div className="mb-3 flex items-start justify-between gap-4">
              <h2 className="font-display text-base font-semibold text-white sm:text-lg">
                {active.title}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setActive(null)}
                aria-label="Zamknij odtwarzacz"
                className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition hover:bg-white/10"
              >
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <p className="mt-3 text-center text-xs text-slate-400">
              <a
                href={active.link}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded text-brand-400 hover:text-brand-300"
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