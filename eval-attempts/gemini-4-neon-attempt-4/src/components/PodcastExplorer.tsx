import { useMemo, useState } from 'react';
import {
  Search,
  Clock,
  Headphones,
  ExternalLink,
  Share2,
  Check,
  Mic2,
  Calendar,
} from 'lucide-react';
import type { PodcastEpisode, PodcastSeriesId } from '../data/podcasts';

interface PodcastExplorerProps {
  episodes: PodcastEpisode[];
}

type FilterValue = 'all' | PodcastSeriesId;

export default function PodcastExplorer({ episodes }: PodcastExplorerProps) {
  const [series, setSeries] = useState<FilterValue>('all');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      all: episodes.length,
      'opanuj-ai': episodes.filter((e) => e.series === 'opanuj-ai').length,
      'przeprogramowani-gosc': episodes.filter((e) => e.series === 'przeprogramowani-gosc')
        .length,
    }),
    [episodes]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      if (series !== 'all' && ep.series !== series) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q) ||
        (ep.guest && ep.guest.toLowerCase().includes(q)) ||
        ep.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [episodes, series, query]);

  const featured = episodes[0];

  const handleCopyLink = async (ep: PodcastEpisode) => {
    try {
      await navigator.clipboard.writeText(ep.url);
      setCopiedId(ep.id);
      setTimeout(() => setCopiedId((prev) => (prev === ep.id ? null : prev)), 1800);
    } catch {
      // ignore clipboard failure
    }
  };

  return (
    <div className="space-y-12">
      {/* Latest Episode Spotlight */}
      {featured && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-obsidian p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-signal/15 px-3 py-1 font-mono text-xs font-semibold text-orange-300 ring-1 ring-signal/35">
                  <span className="h-2 w-2 rounded-full bg-signal animate-pulse" />
                  Najnowszy odcinek
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-widest text-slate-400">
                  {featured.seriesLabel}
                </p>
                <div className="mt-6 flex h-12 items-end gap-1.5" aria-hidden="true">
                  <span className="animate-wave-1 h-10 w-1.5 rounded-full bg-signal" />
                  <span className="animate-wave-2 h-7 w-1.5 rounded-full bg-orange-400" />
                  <span className="animate-wave-3 h-12 w-1.5 rounded-full bg-signal" />
                  <span className="animate-wave-4 h-8 w-1.5 rounded-full bg-sky-400" />
                  <span className="animate-wave-2 h-11 w-1.5 rounded-full bg-signal" />
                  <span className="animate-wave-1 h-6 w-1.5 rounded-full bg-orange-300" />
                  <span className="animate-wave-3 h-9 w-1.5 rounded-full bg-sky-400" />
                  <span className="animate-wave-4 h-11 w-1.5 rounded-full bg-signal" />
                  <span className="animate-wave-1 h-7 w-1.5 rounded-full bg-orange-400" />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 font-mono text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-signal" />
                  {featured.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  {featured.dateFormatted}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
              <div>
                {featured.guest && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                    <Mic2 className="h-3.5 w-3.5 text-signal-dark" />
                    Gość: {featured.guest}
                  </div>
                )}
                <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-slate-950 sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {featured.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featured.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md bg-paper-muted px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-signal px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-signal/25 transition-colors hover:bg-signal-dark"
                >
                  <Headphones className="h-4 w-4" />
                  <span>Słuchaj odcinka na Spotify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyLink(featured)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  {copiedId === featured.id ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700">Skopiowano link</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>Udostępnij</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtruj serie podcastów">
          {(
            [
              { id: 'all', label: `Wszystkie (${counts.all})` },
              { id: 'opanuj-ai', label: `Opanuj.AI Podcast (${counts['opanuj-ai']})` },
              {
                id: 'przeprogramowani-gosc',
                label: `Przeprogramowani ft. Gość (${counts['przeprogramowani-gosc']})`,
              },
            ] as const
          ).map((tab) => {
            const active = series === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSeries(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-obsidian text-white shadow-xs'
                    : 'bg-paper text-slate-600 hover:bg-paper-muted hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj tematu lub gościa..."
            aria-label="Szukaj odcinków podcastu"
            className="w-full rounded-xl border border-slate-200 bg-paper py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-signal focus:bg-white focus:outline-none focus:ring-2 focus:ring-signal/20"
          />
        </div>
      </div>

      {/* Episodes Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-slate-900">
            Brak odcinków dla zapytania „{query}”
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Spróbuj innego słowa kluczowego lub wyczyść filtr serii.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSeries('all');
            }}
            className="mt-4 rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Pokaż wszystkie odcinki
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((ep) => {
            const isAI = ep.series === 'opanuj-ai';
            return (
              <article
                key={ep.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:border-slate-300 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isAI
                          ? 'bg-orange-50 text-signal-dark ring-1 ring-orange-200'
                          : 'bg-blue-50 text-blue-700 ring-1 ring-blue-200'
                      }`}
                    >
                      {ep.seriesLabel}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {ep.duration}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-slate-950 transition-colors group-hover:text-signal-dark">
                    <a
                      href={ep.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus:outline-none"
                    >
                      {ep.title}
                    </a>
                  </h3>

                  {ep.guest && (
                    <p className="mt-1.5 font-mono text-xs font-medium text-slate-600">
                      Gość: <span className="text-slate-900">{ep.guest}</span>
                    </p>
                  )}

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {ep.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {ep.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-paper-muted px-2 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-slate-500">
                      {ep.dateFormatted}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(ep)}
                        aria-label={`Kopiuj link do odcinka ${ep.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
                      >
                        {copiedId === ep.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Share2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <a
                        href={ep.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-obsidian px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-signal"
                      >
                        <span>Słuchaj</span>
                        <ExternalLink className="h-3 w-3" />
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
