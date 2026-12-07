import { useState } from 'react';

export interface Episode {
  title: string;
  url: string;
  publishedAt: string;
  duration: string | null;
  description: string;
  image: string | null;
  audioUrl: string | null;
}

export interface Show {
  id: string;
  name: string;
  tagline: string;
  listeners: string;
  spotifyUrl: string;
  appleUrl?: string;
  feedUrl: string;
  image: string | null;
  episodes: Episode[];
}

interface Props {
  shows: Show[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function PodcastTabs({ shows }: Props) {
  const [activeId, setActiveId] = useState(shows[0]?.id);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const active = shows.find((s) => s.id === activeId) ?? shows[0];

  return (
    <div>
      <div role="tablist" aria-label="Wybierz podcast" className="flex flex-wrap gap-2">
        {shows.map((show) => (
          <button
            key={show.id}
            role="tab"
            id={`tab-${show.id}`}
            aria-selected={show.id === active.id}
            aria-controls={`panel-${show.id}`}
            onClick={() => {
              setActiveId(show.id);
              setPlayingId(null);
            }}
            className={`rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
              show.id === active.id
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/25'
                : 'border border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:bg-white/10'
            }`}
          >
            {show.name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-8"
      >
        <div className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          {active.image && (
            <img
              src={active.image}
              alt={`Okładka podcastu ${active.name}`}
              className="h-28 w-28 shrink-0 rounded-2xl border border-white/10 object-cover"
              loading="lazy"
            />
          )}
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-white">{active.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{active.tagline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="chip border-brand-500/30 bg-brand-500/10 text-brand-300">
                <span aria-hidden="true">🎧</span> {active.listeners} słuchaczy
              </span>
              <a href={active.spotifyUrl} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-white/30 hover:text-white">
                Spotify
              </a>
              {active.appleUrl && (
                <a href={active.appleUrl} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-white/30 hover:text-white">
                  Apple Podcasts
                </a>
              )}
              <a href={active.feedUrl} target="_blank" rel="noopener noreferrer" className="chip transition-colors hover:border-white/30 hover:text-white">
                RSS
              </a>
            </div>
          </div>
        </div>

        <ol className="mt-6 space-y-4">
          {active.episodes.map((episode, index) => {
            const key = `${active.id}-${index}`;
            const isPlaying = playingId === key;
            return (
              <li key={key} className="card p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setPlayingId(isPlaying ? null : key)}
                      disabled={!episode.audioUrl}
                      aria-label={isPlaying ? `Zatrzymaj odcinek: ${episode.title}` : `Odsłuchaj odcinek: ${episode.title}`}
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-white transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                        isPlaying
                          ? 'bg-accent-500 shadow-lg shadow-accent-500/30'
                          : 'bg-brand-500 shadow-lg shadow-brand-500/25 hover:scale-105'
                      }`}
                    >
                      {isPlaying ? (
                        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                        </svg>
                      ) : (
                        <svg className="ml-0.5 h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      )}
                    </button>
                    {episode.duration && (
                      <span className="font-mono text-xs text-slate-500">{episode.duration}</span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <time dateTime={episode.publishedAt} className="text-xs text-slate-500">
                      {formatDate(episode.publishedAt)}
                    </time>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-white">
                      <a
                        href={episode.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-brand-300"
                      >
                        {episode.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{episode.description}</p>

                    {isPlaying && episode.audioUrl && (
                      <audio
                        controls
                        autoPlay
                        src={episode.audioUrl}
                        className="mt-4 h-10 w-full"
                        aria-label={`Odtwarzacz odcinka: ${episode.title}`}
                      />
                    )}

                    <a
                      href={episode.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
                    >
                      Otwórz w Spotify
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}