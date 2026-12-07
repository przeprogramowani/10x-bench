import { useMemo, useState } from 'react';
import { Headphones, Search, Clock, ArrowUpRight, User } from 'lucide-react';
import {
  PODCAST_EPISODES,
  PODCAST_SERIES,
  type PodcastSeriesId,
} from '../data/podcasts';

type FilterOption = 'all' | PodcastSeriesId;

export default function PodcastBrowser() {
  const [activeSeries, setActiveSeries] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PODCAST_EPISODES.filter((ep) => {
      const matchesSeries = activeSeries === 'all' || ep.series === activeSeries;
      if (!matchesSeries) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        (ep.guest && ep.guest.toLowerCase().includes(q)) ||
        ep.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeSeries, query]);

  const counts = useMemo(
    () => ({
      all: PODCAST_EPISODES.length,
      'opanuj-ai': PODCAST_EPISODES.filter((e) => e.series === 'opanuj-ai').length,
      przeprogramowani: PODCAST_EPISODES.filter((e) => e.series === 'przeprogramowani').length,
    }),
    [],
  );

  const tabs: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: 'Wszystkie odcinki', count: counts.all },
    { id: 'opanuj-ai', label: 'Opanuj.AI Podcast', count: counts['opanuj-ai'] },
    { id: 'przeprogramowani', label: 'Przeprogramowani ft. Gość', count: counts.przeprogramowani },
  ];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj serie podcastów">
          {tabs.map((tab) => {
            const active = activeSeries === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSeries(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#0B0E14] text-white shadow-sm'
                    : 'border border-[#E5E2D9] bg-white text-slate-700 hover:border-[#0B0E14]/30 hover:text-[#0B0E14]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    active ? 'bg-white/15 text-slate-200' : 'bg-[#F2F0E9] text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj odcinka, gościa, tematu..."
            aria-label="Szukaj odcinka podcastu"
            className="w-full rounded-xl border border-[#E5E2D9] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B0E14] placeholder:text-slate-400 focus:border-[#FF5A1F] focus:outline-none focus:ring-2 focus:ring-[#FF5A1F]/20"
          />
        </div>
      </div>

      {/* Episode list */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#E5E2D9] bg-white p-12 text-center">
          <Headphones className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 font-display text-lg font-bold text-[#0B0E14]">
            Brak odcinków spełniających kryteria
          </p>
          <p className="mt-1 text-sm text-[#4B5563]">
            Spróbuj wpisać inne słowo kluczowe lub przełącz filtr serii.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveSeries('all');
            }}
            className="mt-4 rounded-lg bg-[#0B0E14] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF5A1F]"
          >
            Wyczyść filtry
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5">
          {filtered.map((ep) => {
            const show = PODCAST_SERIES[ep.series];
            const isAI = ep.series === 'opanuj-ai';
            return (
              <article
                key={ep.id}
                className="group rounded-2xl border border-[#E5E2D9] bg-white p-5 shadow-sm transition-all duration-200 hover:border-[#0B0E14]/25 hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <img
                    src={show.cover}
                    alt={show.name}
                    loading="lazy"
                    className="h-20 w-20 shrink-0 rounded-xl border border-[#E5E2D9] object-cover sm:h-24 sm:w-24"
                  />

                  <div className="min-w-0 flex-1">
                    {/* Metadata bar */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isAI
                            ? 'bg-orange-50 text-[#E04710]'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {show.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#F2F0E9] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                        <Clock className="h-3 w-3 text-slate-500" aria-hidden="true" />
                        {ep.duration}
                      </span>
                      {ep.guest && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E2D9] px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          <User className="h-3 w-3 text-slate-500" aria-hidden="true" />
                          Gość: {ep.guest}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-slate-400">
                        {ep.publishedLabel}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#0B0E14] sm:text-xl">
                      <a
                        href={ep.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#FF5A1F]"
                      >
                        {ep.title}
                      </a>
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {ep.description}
                    </p>

                    {/* Footer row */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {ep.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-md bg-[#FAF9F6] border border-[#E5E2D9] px-2 py-0.5 font-mono text-[11px] text-slate-600"
                          >
                            #{topic}
                          </span>
                        ))}
                      </div>

                      <a
                        href={ep.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0E14] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FF5A1F]"
                      >
                        <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Słuchaj odcinka</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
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
