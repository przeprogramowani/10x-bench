import { useState } from 'react';
import { NAV, SITE } from '../data/site';

interface Props {
  pathname: string;
}

function LogoMark() {
  return (
    <svg className="h-9 w-9 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="url(#header-logo-gradient)" />
      <path d="M18 16L10 24L18 32" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 16L38 24L30 32" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.5 13L21.5 35" stroke="white" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <defs>
        <linearGradient id="header-logo-gradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9142" />
          <stop offset="1" stopColor="#F06400" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Header({ pathname }: Props) {
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2.5" aria-label="Przeprogramowani — strona główna">
          <LogoMark />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Przeprogramowani
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Nawigacja główna">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? 'bg-white/10 text-white'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://10xdevs.pl"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !px-4 !py-2 sm:inline-flex"
          >
            <span aria-hidden="true">⚡</span> 10xDevs
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/5 bg-ink-950/95 backdrop-blur-xl md:hidden">
          <nav className="wrap flex flex-col gap-1 py-4" aria-label="Nawigacja mobilna">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                  isActive(item.href) ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://10xdevs.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2 w-full"
            >
              <span aria-hidden="true">⚡</span> Dołącz do 10xDevs
            </a>
            <a href={`mailto:${SITE.email}`} className="px-3 py-2 text-sm text-slate-500">
              {SITE.email}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}