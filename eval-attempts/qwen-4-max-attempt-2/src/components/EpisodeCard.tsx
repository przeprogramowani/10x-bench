import type { Episode } from '../data/podcasts';
import { formatDate } from '../lib/format';

interface Props {
  episode: Episode;
  cover: string;
}

export default function EpisodeCard({ episode, cover }: Props) {
  return (
    <a
      href={episode.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card group flex gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ember-400/40 hover:shadow-lg hover:shadow-ember-500/5 sm:p-5"
    >
      <img
        src={cover}
        alt=""
        loading="eager"
        decoding="async"
        width={80}
        height={80}
        className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20"
      />
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-ember-300 sm:text-base">
          {episode.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:text-sm">
          {episode.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/4 px-2 py-0.5 text-zinc-400">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {episode.duration}
          </span>
          {episode.date && <span>{formatDate(episode.date)}</span>}
          <span className="inline-flex items-center gap-1 text-emerald-400/90">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14 4.38-1.32 9.84-.66 13.5 1.62.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z" />
            </svg>
            Słuchaj
          </span>
        </div>
      </div>
    </a>
  );
}