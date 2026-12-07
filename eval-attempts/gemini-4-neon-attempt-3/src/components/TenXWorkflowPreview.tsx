import { useState } from 'react';
import { Check, Copy, Sparkles, Terminal } from 'lucide-react';
import { TENX_HERO_MODULES } from '../data/courses';

export default function TenXWorkflowPreview() {
  const [activeId, setActiveId] = useState(TENX_HERO_MODULES[0].id);
  const [copied, setCopied] = useState(false);

  const activeModule =
    TENX_HERO_MODULES.find((mod) => mod.id === activeId) ?? TENX_HERO_MODULES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeModule.command.replace(/^\$\s*/, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="relative rounded-2xl border border-white/12 bg-[#0b101d]/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/12 text-rose-400">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-xs font-semibold text-white">10xDevs • Architektura programu</p>
            <p className="font-mono text-[11px] text-slate-400">5 tygodni • Core Skills Chain</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
          <Sparkles className="h-3 w-3" />
          AI-Native
        </span>
      </div>

      {/* Interactive module selector */}
      <div
        className="mt-4 grid grid-cols-5 gap-1.5"
        role="tablist"
        aria-label="Moduły programu 10xDevs"
      >
        {TENX_HERO_MODULES.map((mod) => {
          const isActive = mod.id === activeModule.id;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(mod.id)}
              className={`group flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition ${
                isActive
                  ? 'border-rose-500/50 bg-rose-500/15 text-white shadow-sm shadow-rose-500/10'
                  : 'border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/15 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <span
                className={`font-mono text-[11px] font-bold ${
                  isActive ? 'text-rose-400' : 'text-slate-500 group-hover:text-slate-300'
                }`}
              >
                {mod.code}
              </span>
              <span className="mt-0.5 truncate text-[11px] font-medium max-w-full">
                {mod.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active module details */}
      <div className="mt-5 rounded-xl border border-white/8 bg-[#060911] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-400">
              {activeModule.code} — {activeModule.name}
            </span>
            <h3 className="mt-1 font-heading text-base font-bold text-white sm:text-lg">
              {activeModule.tagline}
            </h3>
          </div>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{activeModule.summary}</p>

        {/* CLI block */}
        <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0b101d]">
          <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.02] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 font-mono text-[11px] text-slate-400">10x-cli</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] text-slate-400 transition hover:bg-white/5 hover:text-white"
              aria-label="Kopiuj komendę CLI"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">Skopiowano</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Kopiuj</span>
                </>
              )}
            </button>
          </div>
          <div className="p-3.5 font-mono text-xs leading-relaxed">
            <p className="text-sky-300 break-all">{activeModule.command}</p>
            <div className="mt-2.5 space-y-1 text-slate-300">
              {activeModule.outputLines.map((line) => (
                <p
                  key={line}
                  className={line.startsWith('✓') ? 'text-emerald-300/95' : 'text-slate-300'}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Tools tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {activeModule.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
