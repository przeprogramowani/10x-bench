import { useState } from 'react';
import type { Episode } from '../lib/rss';
import { formatDate, formatDuration } from '../lib/format';
import { SHOWS, type ShowSlug } from '../lib/shows';

type Tab = 'all' | ShowSlug;

const TABS: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Wszystkie' },
  { id: 'opanujai', label: 'Opanuj.AI' },
  { id: 'przeprogramowani', label: 'Przeprogramowani ft. Gość' },
];

function EpisodeRow({ episode, showName }: { episode: Episode; showName: string }) {
  const duration = formatDuration(episode.duration);
  return (
    <article className="card-surface group flex gap-4 p-4 transition hover:border-brand-500/40 sm:gap-5 sm:p-5">
      <img
        src={episode.image ?? '/img/podcast-przeprogramowani.jpg'}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
      />
      <div className="min-w-0 flex-1">
        <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-400">
          {showName}
        </p>
        <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-white">
          <a
            href={episode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded transition group-hover:text-brand-300"
          >
            {episode.title}
          </a>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
          {episode.description}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
          <time dateTime={episode.published}>{formatDate(episode.published)}</time>
          {duration && <span className="font-mono">{duration}</span>}
          <a
            href={episode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring ml-auto inline-flex items-center gap-1 rounded font-semibold text-accent-400 hover:text-accent-300"
          >
            Słuchaj <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function PodcastTabs({
  episodes,
}: {
  episodes: Record<ShowSlug, Episode[]>;
}) {
  const [tab, setTab] = useState<Tab>('all');

  const merged = (
    tab === 'all'
      ? [
          ...episodes.opanujai.map((episode) => ({ episode, show: 'opanujai' as const })),
          ...episodes.przeprogramowani.map((episode) => ({
            episode,
            show: 'przeprogramowani' as const,
          })),
        ]
      : episodes[tab].map((episode) => ({ episode, show: tab }))
  )
    .sort((a, b) => +new Date(b.episode.published) - +new Date(a.episode.published))
    .slice(0, 12);

  return (
    <div>
      <div role="tablist" aria-label="Wybierz podcast" className="flex flex-wrap gap-2">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${
              tab === id
                ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-600/25'
                : 'border border-white/10 bg-white/5 text-slate-300 hover:border-brand-500/40 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2" role="tabpanel">
        {merged.map(({ episode, show }) => (
          <EpisodeRow key={episode.id} episode={episode} showName={SHOWS[show].name} />
        ))}
      </div>
    </div>
  );
}