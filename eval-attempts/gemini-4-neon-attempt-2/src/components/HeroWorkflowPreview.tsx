import { useState } from 'react';
import { Terminal, Check, Copy, Sparkles, GitBranch, ShieldCheck, Layers } from 'lucide-react';

interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  badge: string;
  command: string;
  lines: { prefix: string; text: string; tone?: 'muted' | 'accent' | 'success' | 'ai' }[];
  artifact: string;
}

const STAGES: WorkflowStage[] = [
  {
    id: 'research',
    step: '01',
    label: 'Research & Plan',
    badge: 'Context & Specs',
    command: '10x get core-skills-chain --agent claude',
    lines: [
      { prefix: '→', text: 'Pobieranie artefaktów 10xDevs do .claude/skills/', tone: 'muted' },
      { prefix: '✓', text: 'Załadowano: architecture-audit.md, domain-prd.md', tone: 'success' },
      { prefix: '⚡', text: 'Analiza repozytorium: 148 plików TS, 0 konfliktów reguł', tone: 'ai' },
      { prefix: '→', text: 'Wygenerowano plan wdrożenia (4 etapy, kryteria akceptacji)', tone: 'accent' },
    ],
    artifact: '.claude/skills/plan-feature.md',
  },
  {
    id: 'execute',
    step: '02',
    label: 'Skill Chains',
    badge: 'Multi-Agent',
    command: 'herdr run --agents claude,cursor,codex --spec ./specs/auth.md',
    lines: [
      { prefix: '→', text: 'Orkiestracja równoległych agentów na izolowanych branchach', tone: 'muted' },
      { prefix: '⚡', text: '[Claude Code] Implementacja warstwy domeny i typów TS 5', tone: 'ai' },
      { prefix: '⚡', text: '[Cursor Agent] Komponenty UI + testy integracyjne Vitest', tone: 'ai' },
      { prefix: '✓', text: 'Wszystkie etapy Core Skills Chain ukończone (3m 18s)', tone: 'success' },
    ],
    artifact: 'CLAUDE.md · .cursor/rules/10x.mdc',
  },
  {
    id: 'verify',
    step: '03',
    label: 'Verify & Ship',
    badge: 'AI-Native SDLC',
    command: '10x bench --suite repo-review && npm run test:ci',
    lines: [
      { prefix: '✓', text: 'Statyczna analiza typów (strict): 0 błędów', tone: 'success' },
      { prefix: '✓', text: 'AI Code Review + weryfikacja regresji: 100% pass', tone: 'success' },
      { prefix: '⚡', text: '10xBench Score: 92% · Koszt iteracji: $0.14', tone: 'ai' },
      { prefix: '→', text: 'Gotowe do wdrożenia na Cloudflare Workers', tone: 'accent' },
    ],
    artifact: 'PR #248 · Ready to merge',
  },
];

const CLI_CMD = 'npm install -g @przeprogramowani/10x-cli';

export default function HeroWorkflowPreview() {
  const [activeId, setActiveId] = useState<string>(STAGES[0].id);
  const [copied, setCopied] = useState(false);

  const stage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CLI_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="relative min-w-0 max-w-full">
      {/* Ambient subtle frame glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-ai/30 via-white/10 to-brand/30 opacity-75 blur-[1px]"
      />

      <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11]/95 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {/* Top window bar */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-zinc-700" />
            <span className="ml-1.5 inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-xs text-zinc-400">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-ai" />
              <span className="truncate">10x-workflow</span>
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ai/25 bg-ai/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ai">
            <Sparkles className="h-3 w-3" />
            {stage.badge}
          </span>
        </div>

        {/* Interactive Stage Switcher */}
        <div
          role="tablist"
          aria-label="Etapy 10x Workflow"
          className="grid grid-cols-3 border-b border-white/10 bg-black/30"
        >
          {STAGES.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`group flex items-center justify-center gap-2 px-3 py-3 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? 'border-b-2 border-ai bg-white/[0.04] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.02] hover:text-zinc-200'
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? 'text-ai' : 'text-zinc-500 group-hover:text-zinc-400'
                  }`}
                >
                  {item.step}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Terminal content */}
        <div className="min-w-0 p-4 sm:p-6">
          <div className="mb-4 flex min-w-0 items-center gap-2 overflow-x-auto rounded-lg border border-white/10 bg-black/60 px-3.5 py-2.5 font-mono text-xs text-zinc-200 sm:text-sm">
            <span className="shrink-0 select-none text-brand">$</span>
            <code className="whitespace-nowrap">{stage.command}</code>
          </div>

          <div className="space-y-2.5 font-mono text-xs leading-relaxed sm:text-[13px]">
            {stage.lines.map((line, i) => {
              const colorClass =
                line.tone === 'success'
                  ? 'text-emerald-400'
                  : line.tone === 'ai'
                    ? 'text-sky-300'
                    : line.tone === 'accent'
                      ? 'text-rose-300'
                      : 'text-zinc-400';

              return (
                <div key={i} className="flex items-start gap-2.5">
                  <span className={`shrink-0 select-none ${colorClass}`}>{line.prefix}</span>
                  <span className={line.tone === 'muted' ? 'text-zinc-400' : 'text-zinc-200'}>
                    {line.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Artifact metadata bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.025] px-3.5 py-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Layers className="h-3.5 w-3.5 text-zinc-400" />
              {stage.artifact}
            </span>
            <span className="inline-flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1 text-zinc-300">
                <GitBranch className="h-3 w-3 text-ai" />
                main
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </span>
            </span>
          </div>
        </div>

        {/* Footer install snippet */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-black/50 px-5 py-3">
          <div className="min-w-0 truncate font-mono text-[11px] text-zinc-400 sm:text-xs">
            <span className="text-zinc-500">$ </span>
            <span className="text-zinc-200">{CLI_CMD}</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Skopiowano</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Kopiuj</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
