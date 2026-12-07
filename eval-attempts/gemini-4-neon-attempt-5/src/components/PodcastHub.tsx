import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Search,
  ExternalLink,
  Volume2,
  X,
  Clock,
  Calendar,
  Headphones,
} from 'lucide-react';
import type { PodcastEpisode } from '@/data/feeds';

interface PodcastHubProps {
  episodes: PodcastEpisode[];
}

type ShowFilter = 'all' | 'opanuj-ai' | 'przeprogramowani';

const SPEEDS = [1, 1.25, 1.5, 2];

function formatDatePL(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const rem = Math.floor(sec % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(rem)}` : `${pad(mins)}:${pad(rem)}`;
}

export default function PodcastHub({ episodes }: PodcastHubProps) {
  const [filter, setFilter] = useState<ShowFilter>('all');
  const [query, setQuery] = useState('');
  const [activeEpisode, setActiveEpisode] = useState<PodcastEpisode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const counts = useMemo(
    () => ({
      all: episodes.length,
      'opanuj-ai': episodes.filter((e) => e.show === 'opanuj-ai').length,
      przeprogramowani: episodes.filter((e) => e.show === 'przeprogramowani').length,
    }),
    [episodes]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      if (filter !== 'all' && ep.show !== filter) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        ep.showName.toLowerCase().includes(q)
      );
    });
  }, [episodes, filter, query]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = SPEEDS[speedIndex];
  }, [speedIndex, activeEpisode]);

  const handlePlayToggle = (episode: PodcastEpisode) => {
    if (!episode.audioUrl) {
      window.open(episode.link, '_blank', 'noopener,noreferrer');
      return;
    }

    if (activeEpisode?.id === episode.id && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
      return;
    }

    setActiveEpisode(episode);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);

    requestAnimationFrame(() => {
      const audio = audioRef.current;
      if (audio) {
        audio.load();
        audio.playbackRate = SPEEDS[speedIndex];
        audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    });
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setCurrentTime(value);
    if (audioRef.current) {
      audioRef.current.currentTime = value;
    }
  };

  const closePlayer = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setActiveEpisode(null);
  };

  const filterTabs: { id: ShowFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Wszystkie odcinki', count: counts.all },
    { id: 'opanuj-ai', label: 'Opanuj.AI Podcast', count: counts['opanuj-ai'] },
    { id: 'przeprogramowani', label: 'Przeprogramowani ft. Gość', count: counts.przeprogramowani },
  ];

  return (
    <div>
      {/* Filter + Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj serię podcastu">
          {filterTabs.map((tab) => {
            const selected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  selected
                    ? 'border-teal-accent/50 bg-teal-accent/15 text-white'
                    : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-xs ${
                    selected ? 'bg-teal-accent/20 text-teal-accent' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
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
            placeholder="Szukaj odcinka lub gościa..."
            aria-label="Szukaj odcinka podcastu"
            className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-teal-accent/60"
          />
        </div>
      </div>

      {/* Inline Audio Player when active */}
      {activeEpisode && (
        <div className="sticky top-[72px] z-30 mt-6 overflow-hidden rounded-2xl border border-teal-accent/35 bg-[#0a1222]/95 p-4 shadow-2xl shadow-black/70 backdrop-blur-xl">
          <audio
            ref={audioRef}
            src={activeEpisode.audioUrl}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onEnded={() => setIsPlaying(false)}
          />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <button
                type="button"
                onClick={() => handlePlayToggle(activeEpisode)}
                aria-label={isPlaying ? 'Pauza' : 'Odtwórz'}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-accent text-slate-950 transition hover:bg-teal-300"
              >
                {isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 translate-x-0.5 fill-current" />}
              </button>
              <img
                src={activeEpisode.coverImage}
                alt={activeEpisode.showName}
                className="hidden h-11 w-11 shrink-0 rounded-lg object-cover sm:block"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-3.5 w-3.5 shrink-0 text-teal-accent" />
                  <span className="font-mono text-[11px] font-semibold text-teal-accent truncate">
                    {activeEpisode.showName}
                  </span>
                </div>
                <p className="truncate text-sm font-semibold text-white">
                  {activeEpisode.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:w-80">
              <span className="w-12 text-right font-mono text-[11px] text-slate-400">
                {formatSeconds(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Postęp odtwarzania"
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-slate-700 accent-teal-400"
              />
              <span className="w-12 font-mono text-[11px] text-slate-400">
                {duration ? formatSeconds(duration) : activeEpisode.duration}
              </span>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSpeedIndex((idx) => (idx + 1) % SPEEDS.length)}
                className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
              >
                {SPEEDS[speedIndex]}x
              </button>
              <button
                type="button"
                onClick={closePlayer}
                aria-label="Zamknij odtwarzacz"
                className="rounded-lg border border-slate-800 p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Episode List */}
      {filtered.length === 0 ? (
        <div className="surface-card mt-8 rounded-2xl p-12 text-center">
          <Headphones className="mx-auto h-10 w-10 text-slate-600" />
          <p className="mt-4 text-base font-semibold text-white">
            Nie znaleziono odcinków dla frazy „{query}”
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Spróbuj innego hasła lub przełącz filtr serii.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((ep) => {
            const isCurrent = activeEpisode?.id === ep.id;
            const isCurrentlyPlaying = isCurrent && isPlaying;
            return (
              <article
                key={ep.id}
                className={`surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                  isCurrent ? 'border-teal-accent/50 ring-1 ring-teal-accent/30' : ''
                }`}
              >
                <div>
                  <div className="flex items-start gap-4">
                    <img
                      src={ep.coverImage}
                      alt={ep.showName}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-xl border border-slate-700/70 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            ep.show === 'opanuj-ai'
                              ? 'bg-teal-accent/15 text-teal-accent'
                              : 'bg-brand/15 text-brand'
                          }`}
                        >
                          {ep.showName}
                        </span>
                        {ep.duration && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                            <Clock className="h-3 w-3" />
                            {ep.duration}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                        <Calendar className="h-3 w-3" />
                        <time dateTime={ep.publishedAt}>{formatDatePL(ep.publishedAt)}</time>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                    {ep.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {ep.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => handlePlayToggle(ep)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      isCurrentlyPlaying
                        ? 'bg-teal-accent text-slate-950'
                        : 'bg-slate-800/90 text-white hover:bg-teal-accent hover:text-slate-950'
                    }`}
                  >
                    {isCurrentlyPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" />
                        <span>Pauza</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        <span>{ep.audioUrl ? 'Odtwórz odcinek' : 'Słuchaj'}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={ep.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-white"
                  >
                    <span>Otwórz w Spotify</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
