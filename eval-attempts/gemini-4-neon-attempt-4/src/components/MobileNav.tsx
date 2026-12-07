import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import type { NavItem } from '../data/site';

interface MobileNavProps {
  items: NavItem[];
  currentPath: string;
  dark?: boolean;
}

export default function MobileNav({ items, currentPath, dark = false }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
        aria-expanded={open}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
          dark
            ? 'border-white/15 bg-white/5 text-white hover:bg-white/10'
            : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50'
        }`}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          className="fixed inset-x-0 top-[68px] z-50 border-b border-slate-800 bg-obsidian/98 px-6 pb-8 pt-6 text-white shadow-2xl backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Nawigacja mobilna"
        >
          <nav className="flex flex-col gap-2">
            <a
              href="/"
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                currentPath === '/'
                  ? 'bg-white/10 text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              Strona główna
            </a>
            {items.map((item) => {
              const isActive =
                item.href !== '/#kursy' &&
                (currentPath === item.href || currentPath.startsWith(`${item.href}/`));
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-white/10 pt-6">
            <a
              href="https://10xdevs.pl"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-signal px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-signal/25 transition-colors hover:bg-signal-dark"
            >
              <span>10xDevs — Programuj z AI</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
