import { useState, useMemo, useEffect } from 'react';
import { Play, Search, Eye, Calendar, ExternalLink, X, Video } from 'lucide-react';
import type { YouTubeVideo } from '../data/feeds';

interface YouTubeGalleryProps {
  videos: YouTubeVideo[];
}

type CategoryFilter = 'all' | YouTubeVideo['category'];

const CATEGORY_LABELS: Record<YouTubeVideo['category'], string> = {
  'ai-agenci': 'AI i Agenci',
  '10xdevs': '10xDevs',
  kariera: 'Wywiady i Kariera',
};

export default function YouTubeGallery({ videos }: YouTubeGalleryProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    if (selectedVideo) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedVideo]);

  const featured = videos[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = videos.filter((v) => {
      if (category !== 'all' && v.category !== category) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) || v.description.toLowerCase().includes(q)
      );
    });
    if (category === 'all' && !q && featured && list.length > 1) {
      return list.filter((v) => v.videoId !== featured.videoId);
    }
    return list;
  }, [videos, category, query, featured]);

  return (
    <div>
      {/* Featured Latest Video Spotlight */}
      {featured && (
        <div className="mb-12 overflow-hidden rounded-3xl border border-white/10 bg-surface">
          <div className="grid items-center lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setSelectedVideo(featured)}
              className="group relative aspect-video w-full overflow-hidden bg-black text-left lg:col-span-7"
            >
              <img
                src={featured.thumbnail}
                alt={featured.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/95 text-white shadow-2xl shadow-brand/40 transition duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-white" />
                </span>
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                Najnowszy film
              </span>
            </button>

            <div className="p-6 sm:p-8 lg:col-span-5">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="rounded-full border border-ai/30 bg-ai/10 px-2.5 py-0.5 font-medium text-ai">
                  {CATEGORY_LABELS[featured.category]}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {featured.formattedDate}
                </span>
                {featured.formattedViews && (
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    {featured.formattedViews}
                  </span>
                )}
              </div>

              <h2 className="font-heading text-xl font-bold leading-snug text-white sm:text-2xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {featured.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedVideo(featured)}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-hover"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Obejrzyj teraz</span>
                </button>
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white"
                >
                  <span>Na YouTube</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `Wszystkie (${videos.length})` },
              { id: 'ai-agenci', label: 'AI i Agenci' },
              { id: '10xdevs', label: '10xDevs' },
              { id: 'kariera', label: 'Wywiady i Kariera' },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-brand text-white shadow-md shadow-brand/25'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj filmu..."
            aria-label="Szukaj filmu YouTube"
            className="w-full rounded-xl border border-white/10 bg-surface py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-brand/60 focus:ring-2 focus:ring-brand/20"
          />
        </div>
      </div>

      {/* Video Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-surface p-12 text-center">
          <Video className="mx-auto mb-3 h-8 w-8 text-zinc-500" />
          <p className="text-base font-medium text-white">Nie znaleziono pasujących filmów</p>
          <p className="mt-1 text-sm text-zinc-400">Zmień kategorię lub frazę wyszukiwania.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((video) => (
            <article
              key={video.videoId}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-surface-elevated/80"
            >
              <button
                type="button"
                onClick={() => setSelectedVideo(video)}
                className="relative aspect-video w-full overflow-hidden bg-black text-left"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center opacity-90 transition group-hover:opacity-100">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/75 text-white ring-1 ring-white/25 backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-brand group-hover:ring-brand">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                </div>
                <span className="absolute bottom-3 left-3 rounded-md bg-black/75 px-2 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-sm">
                  {CATEGORY_LABELS[video.category]}
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {video.formattedDate}
                  </span>
                  {video.formattedViews && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <Eye className="h-3.5 w-3.5" />
                      {video.formattedViews}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-base font-bold leading-snug text-white transition group-hover:text-brand-hover">
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(video)}
                    className="text-left"
                  >
                    {video.title}
                  </button>
                </h3>

                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  {video.description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(video)}
                    className="font-semibold text-white transition hover:text-brand-hover"
                  >
                    Odtwórz wideo →
                  </button>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-400 transition hover:text-white"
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

      {/* Modal Player */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <p className="truncate font-heading text-sm font-semibold text-white sm:text-base">
                {selectedVideo.title}
              </p>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Zamknij odtwarzacz wideo"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3 text-xs text-zinc-400">
              <span>
                {selectedVideo.formattedDate}
                {selectedVideo.formattedViews ? ` · ${selectedVideo.formattedViews}` : ''}
              </span>
              <a
                href={selectedVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-brand-hover"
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
