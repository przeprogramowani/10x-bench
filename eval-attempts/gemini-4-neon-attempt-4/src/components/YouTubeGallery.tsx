import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Search,
  ExternalLink,
  X,
  Eye,
  Calendar,
  PlayCircle,
} from 'lucide-react';
import {
  getYouTubeThumb,
  getYouTubeWatchUrl,
  type VideoCategory,
  type YouTubeVideo,
} from '../data/youtube';

interface YouTubeGalleryProps {
  videos: YouTubeVideo[];
}

type CategoryFilter = 'all' | VideoCategory;

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'agenci', label: 'Agenci & Workflow' },
  { id: 'ai-w-it', label: 'AI w IT' },
  { id: '10xdevs', label: '10xDevs' },
  { id: 'kariera', label: 'Kariera & Produktywność' },
];

export default function YouTubeGallery({ videos }: YouTubeGalleryProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    if (activeVideo) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeVideo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((v) => {
      if (category !== 'all' && v.category !== category) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [videos, category, query]);

  const featured = videos[0];

  return (
    <div className="space-y-12">
      {/* Featured Latest Video Spotlight */}
      {featured && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setActiveVideo(featured)}
              aria-label={`Odtwórz film: ${featured.title}`}
              className="group relative aspect-video w-full overflow-hidden bg-obsidian text-left lg:col-span-7 lg:aspect-auto lg:min-h-[340px]"
            >
              <img
                src={getYouTubeThumb(featured.id)}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1 font-mono text-xs font-semibold text-white shadow-md">
                Najnowszy film
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-signal text-white shadow-2xl shadow-signal/40 ring-8 ring-white/15 transition-transform duration-200 group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </span>
              <span className="absolute bottom-4 left-5 font-mono text-xs text-slate-200">
                Kliknij, aby odtworzyć tutaj
              </span>
            </button>

            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500">
                  <span className="rounded-md bg-sky-50 px-2.5 py-1 font-semibold text-blue-700 ring-1 ring-blue-200">
                    {featured.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {featured.dateFormatted}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {featured.views}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-slate-950">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {featured.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setActiveVideo(featured)}
                  className="inline-flex items-center gap-2 rounded-xl bg-obsidian px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-signal"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Odtwórz wideo</span>
                </button>
                <a
                  href={getYouTubeWatchUrl(featured.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950"
                >
                  <span>Otwórz na YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj filmy po tematyce">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-obsidian text-white shadow-xs'
                    : 'bg-paper text-slate-600 hover:bg-paper-muted hover:text-slate-950'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj filmu..."
            aria-label="Szukaj filmów YouTube"
            className="w-full rounded-xl border border-slate-200 bg-paper py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-signal focus:bg-white focus:outline-none focus:ring-2 focus:ring-signal/20"
          />
        </div>
      </div>

      {/* Video Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            Brak filmów pasujących do „{query}”
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="mt-4 rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Pokaż wszystkie filmy
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video) => (
            <article
              key={video.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Odtwórz: ${video.title}`}
                  className="relative block aspect-video w-full overflow-hidden bg-slate-900 text-left"
                >
                  <img
                    src={getYouTubeThumb(video.id)}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-md bg-obsidian/85 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                    {video.categoryLabel}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-signal text-white shadow-md transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </button>

                <div className="p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
                    <span>{video.dateFormatted}</span>
                    <span>·</span>
                    <span>{video.views} wyśw.</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-950 transition-colors group-hover:text-signal-dark">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="text-left focus:outline-none"
                    >
                      {video.title}
                    </button>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {video.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-950 transition-colors hover:text-signal-dark"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Oglądaj tutaj</span>
                </button>
                <a
                  href={getYouTubeWatchUrl(video.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-slate-500 transition-colors hover:text-slate-950"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Privacy-Enhanced YouTube Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <PlayCircle className="h-5 w-5 shrink-0 text-signal" />
                <h3 className="truncate font-display text-sm font-bold text-white sm:text-base">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Zamknij odtwarzacz"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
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

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-slate-300">
              <span className="font-mono text-slate-400">
                {activeVideo.dateFormatted} · {activeVideo.views} wyświetleń
              </span>
              <a
                href={getYouTubeWatchUrl(activeVideo.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-orange-300 hover:text-white"
              >
                <span>Otwórz bezpośrednio na YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
