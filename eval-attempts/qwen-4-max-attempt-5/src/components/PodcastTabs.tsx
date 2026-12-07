import { useState } from 'react';
import type { Episode } from '../lib/feeds.ts';
import { SHOWS, formatDate } from '../lib/site.ts';

interface Props {
  episodes: Episode[];
}

type ShowKey = keyof typeof SHOWS;

export default function PodcastTabs({ episodes }: Props) {
  const [active, setActive] = useState<ShowKey>('opanuj-ai');
  const show = SHOWS[active];
  const visible = episodes.filter((e) => e.show === active);

  return (
    <div>
      <div role="tablist" aria-label="Wybierz podcast" className="flex flex-wrap gap-2">
        {(Object.keys(SHOWS) as ShowKey[]).map((key) => (
          <button
            key={key}
            role="tab"
            id={`tab-${key}`}
            aria-selected={active === key}
            aria-controls={`panel-${key}`}
            onClick={() => setActive(key)}
            className={`focus-ring rounded-xl px-5 py-3 font-display text-sm font-semibold transition ${
              active === key
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                : 'border border-white/10 bg-ink-900 text-slate-300 hover:border-brand-500/40 hover:text-white'
            }`}
          >
            {SHOWS[key].name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        className="mt-8"
      >
        <div className="card-surface flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
          <img
            src={show.cover}
            alt={`Okładka podcastu ${show.name}`}
            width="96"
            height="96"
            className="h-24 w-24 rounded-xl object-cover"
          />
          <div className="flex-1">
            <h2 className="font-display text-xl font-bold text-white">{show.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{show.description}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-400">
              {show.listeners}
            </p>
          </div>
          <a
            href={show.spotify}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-brand-500/40 hover:text-brand-300"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.7.7 0 0 1-1 .2c-2.8-1.7-6.3-2.1-10.4-1.1a.7.7 0 1 1-.3-1.4c4.5-1 8.4-.6 11.5 1.3.3.2.4.7.2 1zm1.5-3.3a.9.9 0 0 1-1.2.3c-3.2-2-8.1-2.5-11.9-1.4a.9.9 0 1 1-.5-1.7c4.3-1.3 9.7-.7 13.4 1.6.4.2.5.8.2 1.2zm.1-3.4C15.2 8.4 8.8 8.2 5.2 9.3a1.1 1.1 0 1 1-.6-2.1c4.2-1.3 11.2-1 15.6 1.6a1.1 1.1 0 0 1-1.1 1.9z" />
            </svg>
            Słuchaj na Spotify
          </a>
        </div>

        <ul className="mt-6 grid gap-4 lg:grid-cols-2">
          {visible.map((episode) => (
            <li key={episode.link}>
              <a
                href={episode.link}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface focus-ring group flex h-full gap-4 p-4 transition hover:border-brand-500/40 hover:bg-ink-850"
              >
                <div className="relative shrink-0">
                  <img
                    src={episode.image}
                    alt=""
                    loading="lazy"
                    width="96"
                    height="96"
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                  {episode.duration && (
                    <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {episode.duration}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    <time dateTime={episode.date}>{formatDate(episode.date)}</time>
                  </p>
                  <h3 className="mt-1 line-clamp-2 font-display text-sm font-semibold leading-snug text-white transition group-hover:text-brand-300">
                    {episode.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {episode.description}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}