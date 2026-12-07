import { useState } from 'react';
import type { Episode, Show } from '../data/podcasts';
import { EpisodeCard } from './cards';

export type ShowWithEpisodes = Show & { episodes: Episode[] };

export default function PodcastTabs({ shows }: { shows: ShowWithEpisodes[] }) {
  const [activeId, setActiveId] = useState(shows[0]?.id);
  const active = shows.find((s) => s.id === activeId) ?? shows[0];

  return (
    <div>
      <div role="tablist" aria-label="Wybierz podcast" className="flex flex-wrap gap-2">
        {shows.map((show) => {
          const selected = show.id === active.id;
          return (
            <button
              key={show.id}
              role="tab"
              id={`tab-${show.id}`}
              aria-selected={selected}
              aria-controls={`panel-${show.id}`}
              onClick={() => setActiveId(show.id)}
              className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                selected
                  ? 'bg-gradient-to-r from-brand-600 to-glow-500 text-white shadow-lg shadow-brand-600/25'
                  : 'bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {show.name}
              <span className={`ml-2 text-xs font-normal ${selected ? 'text-white/80' : 'text-slate-500'}`}>
                {show.listeners.replace('Ponad ', '').replace(' słuchaczy', '')}+ słuchaczy
              </span>
            </button>
          );
        })}
      </div>

      {shows.map((show) => (
        <div
          key={show.id}
          role="tabpanel"
          id={`panel-${show.id}`}
          aria-labelledby={`tab-${show.id}`}
          hidden={show.id !== active.id}
        >
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            <img
              src={show.cover}
              alt={`Okładka podcastu ${show.name}`}
              width="120"
              height="120"
              loading="lazy"
              className="h-28 w-28 shrink-0 rounded-2xl object-cover ring-1 ring-white/10"
            />
            <div>
              <p className="text-sm leading-relaxed text-slate-400">{show.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {show.platforms.map((platform) => (
                  <a
                    key={platform.href}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 ring-1 ring-white/10 transition hover:bg-brand-500/15 hover:text-brand-200 hover:ring-brand-500/40"
                  >
                    {platform.name} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {show.episodes.map((episode) => (
              <EpisodeCard key={episode.url} episode={episode} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}