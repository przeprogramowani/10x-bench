import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ExternalLink, Eye, Play, Search } from 'lucide-react';
import type { YouTubeVideo } from '../lib/feeds';

interface YouTubeGalleryProps {
  videos: YouTubeVideo[];
}

type CategoryFilter = 'Wszystkie' | YouTubeVideo['category'];

const CATEGORIES: CategoryFilter[] = ['Wszystkie', 'AI & Agenci', '10xDevs', 'Kariera & Wywiady'];

export default function YouTubeGallery({ videos }: YouTubeGalleryProps) {
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo>(videos[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [category, setCategory] = useState<CategoryFilter>('Wszystkie');
  const [query, setQuery] = useState('');
  const playerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('v');
    if (requestedId) {
      const found = videos.find((v) => v.id === requestedId);
      if (found) {
        setSelectedVideo(found);
      }
    }
  }, [videos]);

  const filteredVideos = useMemo(() => {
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

  const handleSelectVideo = (video: YouTubeVideo) => {
    setSelectedVideo(video);
    setIsPlaying(true);
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="space-y-10">
      {/* Featured / Active Video Player */}
      {selectedVideo && (
        <div
          ref={playerRef}
          className="overflow-hidden rounded-3xl border border-white/12 bg-[#0d121f] shadow-2xl shadow-black/50"
        >
          <div className="grid lg:grid-cols-12">
            <div className="relative bg-black lg:col-span-7 aspect-video lg:aspect-auto lg:min-h-[360px]">
              {isPlaying ? (
                <iframe
                  key={selectedVideo.id}
                  src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="group relative block h-full w-full overflow-hidden text-left"
                  aria-label={`Odtwórz film: ${selectedVideo.title}`}
                >
                  <img
                    src={selectedVideo.thumbnail}
                    alt={selectedVideo.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rose-500 text-white shadow-2xl shadow-rose-500/40 transition duration-300 group-hover:scale-110 group-hover:bg-rose-400">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-lg bg-black/75 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
                    Kliknij, aby odtworzyć tutaj
                  </span>
                </button>
              )}
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-full border border-rose-500/30 bg-rose-500/12 px-3 py-1 font-semibold text-rose-300">
                    {selectedVideo.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    {selectedVideo.publishedLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Eye className="h-3.5 w-3.5" />
                    {selectedVideo.viewsLabel}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-xl font-extrabold leading-snug text-white sm:text-2xl">
                  {selectedVideo.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedVideo.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:bg-rose-400"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Odtwórz film</span>
                  </button>
                )}
                <a
                  href={selectedVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/10"
                >
                  <svg className="h-4 w-4 text-rose-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                  <span>Otwórz na YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/8 bg-[#0b101d] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj filmy według kategorii">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-white text-slate-950 shadow'
                    : 'border border-white/8 bg-white/[0.03] text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj filmów..."
            aria-label="Szukaj filmów YouTube"
            className="w-full rounded-xl border border-white/10 bg-[#060911] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-rose-500/50 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
          />
        </div>
      </div>

      {/* Videos Grid */}
      {filteredVideos.length === 0 ? (
        <div className="rounded-2xl border border-white/8 bg-[#0d121f] p-10 text-center">
          <p className="font-heading text-lg font-bold text-white">Brak pasujących materiałów</p>
          <p className="mt-2 text-sm text-slate-400">
            Zmień kategorię lub wyczyść frazę wyszukiwania.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Wszystkie');
              setQuery('');
            }}
            className="mt-4 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Pokaż wszystkie filmy
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((video) => {
            const isCurrent = selectedVideo?.id === video.id;
            return (
              <article
                key={video.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#0d121f] transition ${
                  isCurrent
                    ? 'border-rose-500/50 ring-1 ring-rose-500/25'
                    : 'border-white/8 hover:border-white/20 hover:bg-[#101726]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectVideo(video)}
                  className="relative aspect-video w-full overflow-hidden bg-slate-900 text-left"
                  aria-label={`Wybierz i odtwórz: ${video.title}`}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-100 backdrop-blur-sm">
                    {video.category}
                  </span>
                  <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-rose-500/95 text-white shadow-lg transition group-hover:scale-110">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <span>{video.publishedLabel}</span>
                    <span>•</span>
                    <span>{video.viewsLabel}</span>
                  </div>

                  <h3 className="mt-2 font-heading text-base font-bold leading-snug text-white transition group-hover:text-rose-300 line-clamp-2">
                    <button
                      type="button"
                      onClick={() => handleSelectVideo(video)}
                      className="text-left"
                    >
                      {video.title}
                    </button>
                  </h3>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400 line-clamp-3">
                    {video.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3.5 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => handleSelectVideo(video)}
                      className="font-semibold text-rose-400 transition hover:text-rose-300"
                    >
                      {isCurrent ? 'Wybrany w odtwarzaczu' : 'Odtwórz tutaj →'}
                    </button>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-400 transition hover:text-white"
                      aria-label={`Otwórz ${video.title} w YouTube`}
                    >
                      <span>YT</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
