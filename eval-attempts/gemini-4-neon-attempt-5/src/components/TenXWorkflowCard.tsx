import { useState } from 'react';
import { Check, Copy, Terminal, Sparkles, Layers, Cpu } from 'lucide-react';

interface AgentTarget {
  id: string;
  label: string;
  dir: string;
  rulesFile: string;
  command: string;
  output: string[];
}

const TARGETS: AgentTarget[] = [
  {
    id: 'claude',
    label: 'Claude Code',
    dir: '.claude/skills/',
    rulesFile: 'CLAUDE.md',
    command: 'npx @przeprogramowani/10x-cli get m1l1 --target claude',
    output: [
      '✓ Pobrano skille Context Engineering (4 pliki)',
      '✓ Zapisano reguły projektu w CLAUDE.md',
      '→ Gotowe: uruchom sesję AI-Native workflow',
    ],
  },
  {
    id: 'cursor',
    label: 'Cursor',
    dir: '.cursor/rules/',
    rulesFile: 'architecture.mdc',
    command: 'npx @przeprogramowani/10x-cli get m2l3 --target cursor',
    output: [
      '✓ Wygenerowano reguły .cursor/rules/architecture.mdc',
      '✓ Skonfigurowano prompt chain dla testów i code review',
      '→ Gotowe: 10xWorkflow aktywny w workspace',
    ],
  },
  {
    id: 'codex',
    label: 'Codex CLI',
    dir: '.agents/',
    rulesFile: 'AGENTS.md',
    command: 'npx @przeprogramowani/10x-cli get m3l2 --target codex',
    output: [
      '✓ Zsynchronizowano AGENTS.md oraz specyfikacje zadań',
      '✓ Podłączono pipeline automatycznej weryfikacji CI',
      '→ Gotowe: orkiestracja agentów w terminalu',
    ],
  },
  {
    id: 'bench',
    label: '10xBench',
    dir: '10xbench/',
    rulesFile: 'benchmark.json',
    command: 'npx @przeprogramowani/10x-cli bench --top',
    output: [
      '★ 10xBench.ai — ewaluacja modeli na realnych zadaniach',
      '  #1 Coding & Architecture · Context Window · Tool Use',
      '→ Wybieraj LLM dla zespołu na podstawie danych',
    ],
  },
];

export default function TenXWorkflowCard() {
  const [activeId, setActiveId] = useState<string>('claude');
  const [copied, setCopied] = useState(false);

  const active = TARGETS.find((t) => t.id === activeId) ?? TARGETS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand/20 via-transparent to-teal-accent/15 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-[#0a0f1c]/95 shadow-2xl shadow-black/70 backdrop-blur-xl">
        {/* Window top bar */}
        <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-teal-accent" />
              10x-workflow — terminal
            </span>
          </div>
          <span className="rounded-full border border-teal-accent/30 bg-teal-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-accent">
            10xCLI v2
          </span>
        </div>

        {/* Target switcher */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-[#080c17] px-4 py-2.5">
          {TARGETS.map((target) => {
            const isSelected = target.id === active.id;
            return (
              <button
                key={target.id}
                type="button"
                onClick={() => {
                  setActiveId(target.id);
                  setCopied(false);
                }}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                  isSelected
                    ? 'bg-brand/15 text-white border border-brand/40 shadow-sm'
                    : 'border border-transparent text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                {target.label}
              </button>
            );
          })}
        </div>

        {/* Terminal body */}
        <div className="space-y-4 p-5 font-mono text-xs sm:text-[13px]">
          <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-[#050811] p-3.5">
            <div className="min-w-0 flex-1 overflow-x-auto">
              <div className="flex items-center gap-2 whitespace-nowrap">
                <span className="select-none text-brand font-bold">$</span>
                <code className="text-slate-100">{active.command}</code>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Kopiuj polecenie"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal-accent" />
                  <span className="text-teal-accent">Skopiowano</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Kopiuj</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-2 rounded-xl border border-slate-800/70 bg-slate-900/40 p-4 leading-relaxed">
            {active.output.map((line, i) => (
              <p
                key={line}
                className={
                  i === active.output.length - 1
                    ? 'text-teal-accent font-medium'
                    : 'text-slate-300'
                }
              >
                {line}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Layers className="h-3.5 w-3.5 text-brand" />
                <span>Katalog artefaktów</span>
              </div>
              <p className="mt-1 font-semibold text-white">{active.dir}</p>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Cpu className="h-3.5 w-3.5 text-teal-accent" />
                <span>Plik kontekstu</span>
              </div>
              <p className="mt-1 font-semibold text-white">{active.rulesFile}</p>
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div className="flex items-center justify-between border-t border-slate-800/80 bg-slate-900/50 px-5 py-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-brand" />
            <span>Context Engineering · Skill Chains · SDLC</span>
          </span>
          <a
            href="https://10xdevs.pl"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-semibold text-teal-accent transition hover:underline"
          >
            10xdevs.pl &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
