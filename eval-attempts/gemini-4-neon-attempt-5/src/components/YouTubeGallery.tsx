import { useEffect, useMemo, useState } from 'react';
import { Play, Search, ExternalLink, X, Eye, Calendar, Video } from 'lucide-react';
import type { YouTubeVideo } from '@/data/feeds';

interface YouTubeGalleryProps {
  videos: YouTubeVideo[];
}

type CategoryFilter = 'Wszystkie' | YouTubeVideo['category'];

const CATEGORIES: CategoryFilter[] = [
  'Wszystkie',
  'AI & Agenci',
  '10xDevs',
  'Wywiady & Konferencje',
  'Inżynieria',
];

function formatDatePL(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

function formatViewsPL(views?: number): string {
  if (!views) return '';
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1).replace('.', ',')} tys. wyświetleń`;
  }
  return `${views} wyświetleń`;
}

export default function YouTubeGallery({ videos }: YouTubeGalleryProps) {
  const [category, setCategory] = useState<CategoryFilter>('Wszystkie');
  const [query, setQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);
  const [playFeaturedInline, setPlayFeaturedInline] = useState(false);

  const featured = videos[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((video) => {
      if (category !== 'Wszystkie' && video.category !== category) return false;
      if (!q) return true;
      return (
        video.title.toLowerCase().includes(q) ||
        video.description.toLowerCase().includes(q) ||
        video.category.toLowerCase().includes(q)
      );
    });
  }, [videos, category, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeVideo ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeVideo]);

  return (
    <div>
      {/* Featured Latest Video Spotlight */}
      {featured && (
        <div className="surface-card overflow-hidden rounded-3xl">
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative aspect-video bg-black lg:col-span-7">
              {playFeaturedInline ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${featured.id}?autoplay=1&rel=0`}
                  title={featured.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayFeaturedInline(true)}
                  aria-label={`Odtwórz film: ${featured.title}`}
                  className="group relative block h-full w-full text-left"
                >
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-brand/40 bg-black/75 px-3 py-1 font-mono text-xs font-semibold text-brand backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-brand" />
                    Najnowszy film
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-2xl shadow-brand/40 transition duration-200 group-hover:scale-110">
                      <Play className="h-7 w-7 translate-x-0.5 fill-current" />
                    </span>
                  </span>
                </button>
              )}
            </div>

            <div className="p-7 sm:p-9 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-slate-400">
                <span className="rounded-md bg-brand/15 px-2.5 py-0.5 font-semibold text-brand">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDatePL(featured.publishedAt)}
                </span>
                {featured.views && (
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {formatViewsPL(featured.views)}
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {featured.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setPlayFeaturedInline(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Oglądaj tutaj</span>
                </button>
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <span>Otwórz na YouTube</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter + Search Controls */}
      <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj kategorię filmów">
          {CATEGORIES.map((cat) => {
            const selected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCategory(cat)}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                  selected
                    ? 'border-brand/50 bg-brand/15 text-white'
                    : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj filmu..."
            aria-label="Szukaj filmu na kanale YouTube"
            className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-brand/60"
          />
        </div>
      </div>

      {/* Video Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card mt-8 rounded-2xl p-12 text-center">
          <Video className="mx-auto h-10 w-10 text-slate-600" />
          <p className="mt-4 text-base font-semibold text-white">
            Brak filmów pasujących do wyszukiwania
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Wyczyść filtr kategorii lub wpisz inne słowa kluczowe.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video) => (
            <article
              key={video.id}
              className="group surface-card surface-card-hover flex flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`Odtwórz: ${video.title}`}
                className="relative aspect-video w-full overflow-hidden bg-slate-900 text-left"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <span className="absolute top-3 left-3 rounded-lg border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                  {video.category}
                </span>
                <span className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-lg transition group-hover:scale-110">
                  <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400">
                  <time dateTime={video.publishedAt}>{formatDatePL(video.publishedAt)}</time>
                  {video.views && (
                    <>
                      <span>·</span>
                      <span>{formatViewsPL(video.views)}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-2.5 line-clamp-2 text-base font-bold leading-snug text-white">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="text-left transition hover:text-brand"
                  >
                    {video.title}
                  </button>
                </h3>

                <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-400">
                  {video.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-brand"
                  >
                    <Play className="h-3.5 w-3.5 fill-current text-brand" />
                    <span>Odtwórz wideo</span>
                  </button>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal Video Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0a0f1c] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <h3 className="truncate text-sm font-bold text-white sm:text-base">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Zamknij odtwarzacz"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-slate-400">
              <span>{formatDatePL(activeVideo.publishedAt)} · {activeVideo.category}</span>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-brand transition hover:text-brand-hover"
              >
                <span>Oglądaj bezpośrednio na YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
