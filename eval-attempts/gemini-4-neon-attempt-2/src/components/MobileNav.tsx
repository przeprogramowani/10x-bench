import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { NavItem } from '../data/site';

interface MobileNavProps {
  items: NavItem[];
  currentPath: string;
}

export default function MobileNav({ items, currentPath }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
        aria-expanded={open}
        className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-200 transition hover:bg-white/10 hover:text-white"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="fixed inset-0 top-[105px] z-50 bg-zinc-950/95 backdrop-blur-xl animate-in fade-in duration-150">
          <nav
            aria-label="Nawigacja mobilna"
            className="mx-auto flex max-w-screen-xl flex-col gap-2 px-6 py-8"
          >
            {items.map((item) => {
              const isActive =
                item.href === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition ${
                    isActive
                      ? 'bg-brand/15 text-white border border-brand/30'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                  )}
                </a>
              );
            })}

            <div className="my-4 h-px bg-white/10" />

            <a
              href="https://10xdevs.pl"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-hover"
            >
              <span>10xDevs 5.0 — Programuj z AI</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="https://przeprogramowani.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
            >
              <span>Newsletter 3-2-1</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
