import { useState, useRef, useEffect, useMemo } from 'react';
import {
  Play,
  Pause,
  Search,
  ExternalLink,
  Clock,
  Calendar,
  Volume2,
  X,
  RotateCcw,
  RotateCw,
  Headphones,
} from 'lucide-react';
import type { PodcastEpisode } from '../data/feeds';

interface PodcastExplorerProps {
  episodes: PodcastEpisode[];
}

type ShowFilter = 'all' | 'opanuj-ai' | 'przeprogramowani';

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export default function PodcastExplorer({ episodes }: PodcastExplorerProps) {
  const [filter, setFilter] = useState<ShowFilter>('all');
  const [query, setQuery] = useState('');
  const [activeEpisode, setActiveEpisode] = useState<PodcastEpisode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  const counts = useMemo(
    () => ({
      all: episodes.length,
      'opanuj-ai': episodes.filter((e) => e.show === 'opanuj-ai').length,
      przeprogramowani: episodes.filter((e) => e.show === 'przeprogramowani').length,
    }),
    [episodes]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeEpisode) return;

    audio.src = activeEpisode.audioUrl;
    audio.load();
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [activeEpisode]);

  const handlePlayToggle = (episode: PodcastEpisode) => {
    if (activeEpisode?.id === episode.id) {
      const audio = audioRef.current;
      if (!audio) return;
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      return;
    }
    setCurrentTime(0);
    setDuration(0);
    setActiveEpisode(episode);
  };

  const skip = (delta: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(duration || 0, audio.currentTime + delta));
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const val = Number(e.target.value);
    if (audio) {
      audio.currentTime = val;
    }
    setCurrentTime(val);
  };

  return (
    <div className={activeEpisode ? 'pb-28' : ''}>
      {/* Filter & Search Bar */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `Wszystkie (${counts.all})` },
              { id: 'opanuj-ai', label: `Opanuj.AI (${counts['opanuj-ai']})` },
              { id: 'przeprogramowani', label: `Przeprogramowani (${counts.przeprogramowani})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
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
            placeholder="Szukaj odcinka lub gościa..."
            aria-label="Szukaj odcinka podcastu"
            className="w-full rounded-xl border border-white/10 bg-surface py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-brand/60 focus:ring-2 focus:ring-brand/20"
          />
        </div>
      </div>

      {/* Episodes List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-surface p-12 text-center">
          <Headphones className="mx-auto mb-3 h-8 w-8 text-zinc-500" />
          <p className="text-base font-medium text-white">Brak odcinków pasujących do wyszukiwania</p>
          <p className="mt-1 text-sm text-zinc-400">Spróbuj wpisać inne słowo kluczowe lub wyczyść filtr.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((episode) => {
            const isCurrent = activeEpisode?.id === episode.id;
            const playingThis = isCurrent && isPlaying;

            return (
              <article
                key={episode.id}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition sm:p-6 ${
                  isCurrent
                    ? 'border-brand/50 bg-surface-elevated shadow-lg shadow-brand/10'
                    : 'border-white/10 bg-surface hover:border-white/20 hover:bg-surface-elevated/70'
                }`}
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Cover art + Play overlay */}
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                    <img
                      src={episode.coverImage}
                      alt={episode.showName}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    {episode.audioUrl && (
                      <button
                        type="button"
                        onClick={() => handlePlayToggle(episode)}
                        aria-label={playingThis ? `Wstrzymaj ${episode.title}` : `Odtwórz ${episode.title}`}
                        className="absolute inset-0 flex items-center justify-center bg-black/45 text-white transition hover:bg-black/60"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/40">
                          {playingThis ? (
                            <Pause className="h-5 w-5" />
                          ) : (
                            <Play className="ml-0.5 h-5 w-5" />
                          )}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Episode Content */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2.5 text-xs">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-medium ${
                          episode.show === 'opanuj-ai'
                            ? 'border border-ai/30 bg-ai/10 text-ai'
                            : 'border border-brand/30 bg-brand/10 text-brand-hover'
                        }`}
                      >
                        {episode.showName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-400">
                        <Calendar className="h-3.5 w-3.5" />
                        {episode.formattedDate}
                      </span>
                      {episode.duration && (
                        <span className="inline-flex items-center gap-1 font-mono text-zinc-400">
                          <Clock className="h-3.5 w-3.5" />
                          {episode.duration}
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading text-lg font-bold leading-snug text-white sm:text-xl">
                      {episode.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {episode.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {episode.audioUrl && (
                        <button
                          type="button"
                          onClick={() => handlePlayToggle(episode)}
                          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                            playingThis
                              ? 'bg-brand text-white'
                              : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                          }`}
                        >
                          {playingThis ? (
                            <>
                              <Pause className="h-3.5 w-3.5" />
                              <span>Wstrzymaj</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" />
                              <span>{isCurrent ? 'Wznów odtwarzanie' : 'Posłuchaj tutaj'}</span>
                            </>
                          )}
                        </button>
                      )}

                      {episode.link && (
                        <a
                          href={episode.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white"
                        >
                          <span>Otwórz w Spotify / Podcasters</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Hidden HTML5 Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Sticky Bottom Audio Player */}
      {activeEpisode && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-zinc-950/95 backdrop-blur-xl shadow-2xl">
          <div className="mx-auto flex max-w-screen-xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
            <div className="flex min-w-0 items-center gap-3 sm:w-72">
              <img
                src={activeEpisode.coverImage}
                alt={activeEpisode.showName}
                className="h-11 w-11 shrink-0 rounded-lg border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{activeEpisode.title}</p>
                <p className="truncate text-xs text-zinc-400">{activeEpisode.showName}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1.5">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => skip(-15)}
                  aria-label="Cofnij o 15 sekund"
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handlePlayToggle(activeEpisode)}
                  aria-label={isPlaying ? 'Wstrzymaj' : 'Odtwórz'}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-hover"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => skip(15)}
                  aria-label="Przewiń o 15 sekund"
                  className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <RotateCw className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2.5 font-mono text-[11px] text-zinc-400">
                <span className="w-10 text-right">{formatSec(currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Postęp odtwarzania"
                  className="h-1.5 flex-1 cursor-pointer accent-brand"
                />
                <span className="w-10">{formatSec(duration)}</span>
              </div>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <Volume2 className="h-4 w-4 text-zinc-400" />
              <button
                type="button"
                onClick={() => {
                  audioRef.current?.pause();
                  setIsPlaying(false);
                  setActiveEpisode(null);
                }}
                aria-label="Zamknij odtwarzacz"
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
