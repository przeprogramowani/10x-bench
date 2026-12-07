import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../lib/site.ts';

interface Props {
  currentPath: string;
}

export default function MobileMenu({ currentPath }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
        className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition hover:bg-white/5"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Nawigacja mobilna"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-white/5 bg-ink-950/98 px-4 py-6 backdrop-blur-lg"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={currentPath === link.href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`focus-ring block rounded-xl px-4 py-3 font-display text-lg font-medium transition ${
                    currentPath === link.href
                      ? 'bg-white/5 text-brand-400'
                      : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a
                href="https://10xdevs.pl"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring block rounded-xl bg-brand-500 px-4 py-3 text-center font-semibold text-white shadow-md shadow-brand-500/25 transition hover:bg-brand-600"
              >
                10xDevs — dołącz do waitlisty ↗
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}