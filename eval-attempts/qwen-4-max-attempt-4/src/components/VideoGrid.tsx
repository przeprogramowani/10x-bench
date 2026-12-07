import { useEffect, useState } from 'react';

export interface Video {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  thumbnail: string;
  views: number;
  description: string;
}

interface Props {
  videos: Video[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatViews(views: number) {
  if (views >= 1000) return `${(views / 1000).toFixed(1).replace('.', ',')} tys.`;
  return String(views);
}

export default function VideoGrid({ videos }: Props) {
  const [selected, setSelected] = useState<Video | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => setSelected(video)}
              className="card group flex h-full w-full flex-col overflow-hidden text-left transition-transform duration-300 hover:-translate-y-1"
              aria-label={`Odtwórz film: ${video.title}`}
            >
              <span className="relative block aspect-video w-full overflow-hidden bg-ink-800">
                <img
                  src={video.thumbnail}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-xl">
                    <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </span>
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="font-display line-clamp-2 text-base font-semibold leading-snug text-white transition-colors group-hover:text-brand-300">
                  {video.title}
                </span>
                <span className="mt-auto flex items-center gap-3 pt-3 text-xs text-slate-500">
                  <time dateTime={video.publishedAt}>{formatDate(video.publishedAt)}</time>
                  <span aria-hidden="true">•</span>
                  <span>{formatViews(video.views)} wyświetleń</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="card w-full max-w-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-4">
              <h2 className="font-display text-sm font-semibold leading-snug text-white sm:text-base">
                {selected.title}
              </h2>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Zamknij odtwarzacz"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/15"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0`}
                title={selected.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-xs text-slate-500">
              <span>
                {formatDate(selected.publishedAt)} • {formatViews(selected.views)} wyświetleń
              </span>
              <a
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-400 transition-colors hover:text-brand-300"
              >
                Obejrzyj na YouTube →
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}