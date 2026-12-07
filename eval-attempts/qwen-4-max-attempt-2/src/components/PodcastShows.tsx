import { useState } from 'react';
import type { PodcastShow } from '../data/podcasts';
import EpisodeCard from './EpisodeCard';

export default function PodcastShows({ shows }: { shows: PodcastShow[] }) {
  const [activeId, setActiveId] = useState(shows[0].id);
  const active = shows.find((s) => s.id === activeId) ?? shows[0];

  return (
    <div>
      <div role="tablist" aria-label="Wybierz podcast" className="flex flex-col gap-3 sm:flex-row">
        {shows.map((show) => {
          const selected = show.id === activeId;
          return (
            <button
              key={show.id}
              role="tab"
              id={`tab-${show.id}`}
              aria-selected={selected}
              aria-controls={`panel-${show.id}`}
              onClick={() => setActiveId(show.id)}
              className={`flex flex-1 items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                selected
                  ? 'border-ember-400/40 bg-night-800 shadow-lg shadow-ember-500/5'
                  : 'border-white/8 bg-night-900/60 hover:border-white/20 hover:bg-night-800/60'
              }`}
            >
              <img
                src={show.cover}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-xl object-cover"
              />
              <span className="min-w-0">
                <span className={`block font-display text-base font-semibold ${selected ? 'text-white' : 'text-zinc-300'}`}>
                  {show.name}
                </span>
                <span className="mt-0.5 block font-mono text-xs text-zinc-500">
                  {show.listeners}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-8"
      >
        <p className="max-w-3xl text-base leading-relaxed text-zinc-400">{active.description}</p>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {active.episodes.map((episode) => (
            <EpisodeCard key={episode.url} episode={episode} cover={active.cover} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="eyebrow text-zinc-500">Słuchaj na:</span>
          {active.platforms.map((platform) => (
            <a
              key={platform.url}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/4 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-ember-400/40 hover:text-ember-300"
            >
              {platform.name}
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}