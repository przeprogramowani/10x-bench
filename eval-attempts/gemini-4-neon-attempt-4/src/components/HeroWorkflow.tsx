import { useState } from 'react';
import { Check, Copy, Terminal, Sparkles, Layers } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/courses';

export default function HeroWorkflow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const stage = WORKFLOW_STAGES[activeIndex];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(stage.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative rounded-2xl border border-white/12 bg-obsidian-soft/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-5">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            10xWorkflow · AI-Native SDLC
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-orange-300 ring-1 ring-signal/30">
          <Sparkles className="h-3 w-3" />
          v5.0 preview
        </span>
      </div>

      {/* Interactive Stage Tabs */}
      <div
        className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        role="tablist"
        aria-label="Etapy 10xWorkflow"
      >
        {WORKFLOW_STAGES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveIndex(idx);
                setCopied(false);
              }}
              className={`group flex flex-col items-start rounded-xl border px-3 py-2 text-left transition-all ${
                isActive
                  ? 'border-signal/60 bg-signal/12 text-white shadow-sm shadow-signal/10'
                  : 'border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:bg-white/[0.05] hover:text-slate-200'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-semibold ${
                  isActive ? 'text-signal' : 'text-slate-500 group-hover:text-slate-400'
                }`}
              >
                {item.step}
              </span>
              <span className="mt-0.5 text-xs font-semibold leading-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage Details */}
      <div className="mt-4 rounded-xl border border-white/8 bg-[#080B10] p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-signal">
              Etap {stage.step} / 04
            </p>
            <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
              {stage.title}
            </h3>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {stage.description}
        </p>

        {/* Command line */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-obsidian-soft px-3 py-2.5 font-mono text-xs">
          <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
            <Terminal className="h-3.5 w-3.5 shrink-0 text-signal" />
            <code className="whitespace-nowrap text-slate-100">{stage.command}</code>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Kopiuj polecenie"
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-300">OK</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span className="hidden sm:inline">Kopiuj</span>
              </>
            )}
          </button>
        </div>

        {/* Terminal output */}
        <div className="mt-3 space-y-1.5 font-mono text-xs">
          {stage.output.map((line) => (
            <div key={line} className="flex items-start gap-2 text-slate-300">
              <span
                className={
                  line.startsWith('✓')
                    ? 'text-emerald-400'
                    : 'text-sky-400'
                }
              >
                {line.slice(0, 1)}
              </span>
              <span>{line.slice(2)}</span>
            </div>
          ))}
        </div>

        {/* Artifacts footer */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-3.5">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
            <Layers className="h-3 w-3" />
            Artefakty:
          </span>
          {stage.artifacts.map((artifact) => (
            <span
              key={artifact}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-200"
            >
              {artifact}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
