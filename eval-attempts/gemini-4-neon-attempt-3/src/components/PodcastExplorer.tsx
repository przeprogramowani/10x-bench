import { useMemo, useState } from 'react';
import { Clock, ExternalLink, Headphones, Radio, Search } from 'lucide-react';
import type { PodcastEpisode } from '../lib/feeds';

interface PodcastExplorerProps {
  episodes: PodcastEpisode[];
}

type FilterKey = 'all' | 'opanuj-ai' | 'przeprogramowani';

export default function PodcastExplorer({ episodes }: PodcastExplorerProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(
    () => ({
      all: episodes.length,
      'opanuj-ai': episodes.filter((e) => e.show === 'opanuj-ai').length,
      przeprogramowani: episodes.filter((e) => e.show === 'przeprogramowani').length,
    }),
    [episodes],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      if (filter !== 'all' && ep.show !== filter) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        ep.showLabel.toLowerCase().includes(q)
      );
    });
  }, [episodes, filter, query]);

  const featured = episodes[0];

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: 'Wszystkie odcinki', count: counts.all },
    { key: 'opanuj-ai', label: 'Opanuj.AI Podcast', count: counts['opanuj-ai'] },
    { key: 'przeprogramowani', label: 'Przeprogramowani ft. Gość', count: counts.przeprogramowani },
  ];

  return (
    <div className="space-y-10">
      {/* Spotlight Latest Episode */}
      {featured && (
        <article className="overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#101729] via-[#0d121f] to-[#0a101b] p-6 shadow-2xl shadow-black/40 sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="relative mx-auto aspect-square max-w-[240px] overflow-hidden rounded-2xl border border-white/12 bg-slate-900 shadow-xl">
                <img
                  src={featured.coverImage}
                  alt={featured.showLabel}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow">
                  <Radio className="h-3 w-3" />
                  Najnowszy
                </span>
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-9">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="rounded-full border border-sky-500/30 bg-sky-500/12 px-3 py-1 font-semibold text-sky-300">
                  {featured.showLabel}
                </span>
                <span className="text-slate-400">{featured.publishedLabel}</span>
                <span className="text-slate-600">•</span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {featured.duration}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                {featured.title}
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {featured.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:bg-rose-400"
                >
                  <Headphones className="h-4 w-4" />
                  <span>Słuchaj odcinka</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Filter & Search controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/8 bg-[#0b101d] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj podcasty">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-white text-slate-950 shadow'
                    : 'border border-white/8 bg-white/[0.03] text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    active ? 'bg-slate-900/10 text-slate-800' : 'bg-white/8 text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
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
            placeholder="Szukaj po tytule lub gościu..."
            aria-label="Szukaj odcinków podcastu"
            className="w-full rounded-xl border border-white/10 bg-[#060911] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-rose-500/50 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
          />
        </div>
      </div>

      {/* Episodes Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/8 bg-[#0d121f] p-10 text-center">
          <p className="font-heading text-lg font-bold text-white">Brak pasujących odcinków</p>
          <p className="mt-2 text-sm text-slate-400">
            Spróbuj wpisać inne słowo kluczowe lub zresetuj filtr serii.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-4 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Pokaż wszystkie odcinki
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((ep) => {
            const isAI = ep.show === 'opanuj-ai';
            return (
              <article
                key={ep.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/8 bg-[#0d121f] p-5 transition hover:border-white/20 hover:bg-[#101726] sm:p-6"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <img
                      src={ep.coverImage}
                      alt={ep.showLabel}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-xl border border-white/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-semibold ${
                            isAI
                              ? 'border-sky-500/30 bg-sky-500/10 text-sky-300'
                              : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                          }`}
                        >
                          {ep.showLabel}
                        </span>
                        <span className="text-slate-400">{ep.publishedLabel}</span>
                      </div>
                      <p className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                        <Clock className="h-3 w-3" />
                        <span>{ep.duration}</span>
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-white transition group-hover:text-rose-300">
                    <a href={ep.url} target="_blank" rel="noopener noreferrer">
                      {ep.title}
                    </a>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400 line-clamp-3">
                    {ep.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4">
                  <a
                    href={ep.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-white transition hover:text-rose-300"
                  >
                    <Headphones className="h-3.5 w-3.5 text-rose-400" />
                    <span>Odtwórz w Spotify / Podcasters</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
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
