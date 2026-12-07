import { useEffect, useState } from 'react';
import type { NavLink } from '../data/site';
import { LINKS } from '../data/site';

interface Props {
  links: NavLink[];
  currentPath: string;
}

export default function MobileMenu({ links, currentPath }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? currentPath === '/' : currentPath.startsWith(href);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white"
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
          className="absolute inset-x-0 top-16 border-b border-white/10 bg-night-900/95 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`rounded-lg px-4 py-3 text-base font-medium transition ${
                  isActive(link.href)
                    ? 'bg-brand-500/15 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={LINKS.tenXDevs}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
            >
              10xDevs — programuj z AI ↗
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}