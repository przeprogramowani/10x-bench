import { useEffect, useMemo, useState } from 'react';
import { Play, Search, X, ExternalLink, Eye, Calendar } from 'lucide-react';
import {
  YOUTUBE_VIDEOS,
  getYouTubeThumb,
  getYouTubeWatchUrl,
  type VideoCategory,
  type YouTubeVideo,
} from '../data/youtube';

const CATEGORIES: VideoCategory[] = [
  'Wszystkie',
  'Agenci AI',
  '10xDevs',
  'Kariera i Branża',
  'UI & Engineering',
];

export default function YouTubeGallery() {
  const [category, setCategory] = useState<VideoCategory>('Wszystkie');
  const [query, setQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);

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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return YOUTUBE_VIDEOS.filter((v) => {
      const matchCat = category === 'Wszystkie' || v.category === category;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj filmy po kategorii">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#0B0E14] text-white shadow-sm'
                    : 'border border-[#E5E2D9] bg-white text-slate-700 hover:border-[#0B0E14]/30 hover:text-[#0B0E14]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj filmu na kanale..."
            aria-label="Szukaj filmu YouTube"
            className="w-full rounded-xl border border-[#E5E2D9] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B0E14] placeholder:text-slate-400 focus:border-[#FF5A1F] focus:outline-none focus:ring-2 focus:ring-[#FF5A1F]/20"
          />
        </div>
      </div>

      {/* Videos Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#E5E2D9] bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-[#0B0E14]">
            Nie znaleziono pasujących filmów
          </p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Zmień frazę wyszukiwania lub wybierz kategorię „Wszystkie”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('Wszystkie');
            }}
            className="mt-4 rounded-lg bg-[#0B0E14] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF5A1F]"
          >
            Pokaż wszystkie filmy
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video) => (
            <article
              key={video.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E2D9] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/5"
            >
              {/* Thumbnail trigger */}
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="relative aspect-video w-full overflow-hidden bg-[#0B0E14] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                aria-label={`Odtwórz film: ${video.title}`}
              >
                <img
                  src={getYouTubeThumb(video.id)}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-md bg-[#0B0E14]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                  {video.category}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5A1F] text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {video.publishedLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      {video.views} wyśw.
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-[#0B0E14]">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="text-left transition-colors hover:text-[#FF5A1F]"
                    >
                      {video.title}
                    </button>
                  </h3>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4B5563]">
                    {video.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5E2D9] pt-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B0E14] transition-colors hover:text-[#FF5A1F]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Oglądaj tutaj</span>
                  </button>
                  <a
                    href={getYouTubeWatchUrl(video.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition-colors hover:text-[#0B0E14]"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Video Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0E14] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#FF8A5B]">{activeVideo.category}</p>
                <h3 className="truncate font-display text-sm font-bold text-white sm:text-base">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Zamknij odtwarzacz"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-slate-300 sm:max-w-2xl">
                {activeVideo.description}
              </p>
              <a
                href={getYouTubeWatchUrl(activeVideo.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#FF5A1F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E04710]"
              >
                <span>Otwórz na YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
