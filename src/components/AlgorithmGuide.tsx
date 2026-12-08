import { BookOpen, Clock, Code2, Cpu, GitCompare, ShieldAlert } from 'lucide-react';
import type { KnapsackStep } from '../algorithm/types';
import type { Translations } from '../i18n/translations';

interface AlgorithmGuideProps {
  currentStep: KnapsackStep;
  t: Translations;
}

const PSEUDOCODE_LINES = [
  { line: 1, code: 'function knapsack01(weights[1..n], values[1..n], W):', group: 'header' },
  { line: 2, code: '  create DP[0..n][0..W] initialized to 0', group: 'init' },
  { line: 3, code: '  for i ← 1 to n:', group: 'loop' },
  { line: 4, code: '    for w ← 1 to W:', group: 'loop' },
  { line: 5, code: '      if weights[i] > w:', group: 'cannot_fit' },
  { line: 6, code: '        DP[i][w] ← DP[i - 1][w]               // item too heavy', group: 'cannot_fit' },
  { line: 7, code: '      else:', group: 'branch' },
  { line: 8, code: '        exclude ← DP[i - 1][w]', group: 'skip' },
  { line: 9, code: '        include ← values[i] + DP[i - 1][w - weights[i]]', group: 'take' },
  { line: 10, code: '        DP[i][w] ← max(exclude, include)', group: 'decide' },
  { line: 11, code: '  // Backtrack from DP[n][W] to recover selected items', group: 'backtrack' },
  { line: 12, code: '  w ← W; selected ← []', group: 'backtrack' },
  { line: 13, code: '  for i ← n down to 1:', group: 'backtrack' },
  { line: 14, code: '    if DP[i][w] ≠ DP[i - 1][w]:', group: 'backtrack_take' },
  { line: 15, code: '      selected.push(i); w ← w - weights[i]', group: 'backtrack_take' },
  { line: 16, code: '  return DP[n][W], selected', group: 'complete' },
] as const;

function getActiveLines(step: KnapsackStep): Set<number> {
  switch (step.decision) {
    case 'init':
      return new Set([2]);
    case 'cannot_fit':
      return new Set([5, 6]);
    case 'take':
      return new Set([8, 9, 10]);
    case 'skip':
    case 'tie_skip':
      return new Set([8, 9, 10]);
    case 'backtrack_take':
      return new Set([14, 15]);
    case 'backtrack_skip':
      return new Set([13, 14]);
    case 'complete':
      return new Set([16]);
  }
}

export function AlgorithmGuide({ currentStep, t }: AlgorithmGuideProps) {
  const activeLines = getActiveLines(currentStep);

  return (
    <section
      id="guide"
      aria-labelledby="guide-heading"
      className="lab-panel min-w-0 max-w-full scroll-mt-20 overflow-hidden rounded-lg p-4 sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#38E1FF]/30 bg-[#38E1FF]/10 text-[#38E1FF]">
          <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div>
          <h2
            id="guide-heading"
            className="font-display text-lg font-bold text-[#F4F2EC]"
          >
            {t.guide.title}
          </h2>
          <p className="text-xs text-[#8C93A1]">{t.guide.subtitle}</p>
        </div>
      </div>

      {/* 4 Concept Cards */}
      <div className="mt-5 grid gap-3.5 md:grid-cols-2">
        <article className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4F2EC]">
            <BookOpen className="h-4 w-4 text-[#C8FF3E]" aria-hidden="true" />
            {t.guide.whatTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A2A8B4]">
            {t.guide.whatBody}
          </p>
        </article>

        <article className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4F2EC]">
            <ShieldAlert className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
            {t.guide.zeroOneTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A2A8B4]">
            {t.guide.zeroOneBody}
          </p>
        </article>

        <article className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4F2EC]">
            <Cpu className="h-4 w-4 text-[#38E1FF]" aria-hidden="true" />
            {t.guide.dpTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A2A8B4]">
            {t.guide.dpBody}
          </p>
        </article>

        <article className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F4F2EC]">
            <GitCompare className="h-4 w-4 text-[#52E5A8]" aria-hidden="true" />
            {t.guide.takeSkipTitle}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A2A8B4]">
            {t.guide.takeSkipBody}
          </p>
        </article>
      </div>

      {/* Recurrence + Complexity + Synced Pseudocode */}
      <div className="mt-5 grid min-w-0 gap-4 lg:grid-cols-12">
        {/* Recurrence & Complexity */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="min-w-0 rounded-md border border-[var(--border-medium)] bg-[#0E1116] p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#C8FF3E]">
              {t.guide.recurrenceTitle}
            </h3>
            <div
              dir="ltr"
              translate="no"
              className="font-mono-num lab-scroll mt-3 space-y-2 overflow-x-auto rounded border border-white/[0.06] bg-[#0B0D10] p-3 text-xs leading-relaxed text-[#E4E7ED]"
            >
              <div>
                <span className="text-[#6C7382]">if wᵢ &gt; w:</span>
                <div className="ps-3 text-[#F5A623]">DP[i][w] = DP[i - 1][w]</div>
              </div>
              <div>
                <span className="text-[#6C7382]">else:</span>
                <div className="ps-3 text-[#C8FF3E]">
                  DP[i][w] = max(
                  <span className="text-[#38E1FF]">DP[i - 1][w]</span>,{' '}
                  <span className="text-[#C8FF3E]">vᵢ + DP[i - 1][w - wᵢ]</span>)
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38E1FF]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t.guide.complexityTitle}
            </h3>
            <div className="mt-3 space-y-3 text-xs">
              <div>
                <p className="font-mono-num font-semibold text-[#F4F2EC]">
                  {t.guide.timeLabel}
                </p>
                <p className="mt-1 leading-relaxed text-[#8C93A1]">
                  {t.guide.timeDesc}
                </p>
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-3">
                <p className="font-mono-num font-semibold text-[#F4F2EC]">
                  {t.guide.spaceLabel}
                </p>
                <p className="mt-1 leading-relaxed text-[#8C93A1]">
                  {t.guide.spaceDesc}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live-Synced Pseudocode */}
        <div className="min-w-0 overflow-hidden rounded-md border border-[var(--border-medium)] bg-[#0B0D10] p-4 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4F2EC]">
              <Code2 className="h-4 w-4 text-[#C8FF3E]" aria-hidden="true" />
              {t.guide.pseudocodeTitle}
            </h3>
            <span className="rounded border border-[#C8FF3E]/30 bg-[#C8FF3E]/10 px-2 py-0.5 text-[10px] font-semibold text-[#C8FF3E]">
              {t.guide.pseudocodeActiveLine}
            </span>
          </div>

          <pre
            dir="ltr"
            translate="no"
            className="lab-scroll font-mono-num max-w-full overflow-x-auto overscroll-x-contain text-[11px] leading-6 sm:text-xs"
          >
            <code>
              {PSEUDOCODE_LINES.map(({ line, code }) => {
                const isActive = activeLines.has(line);
                return (
                  <div
                    key={line}
                    className={`flex items-start gap-3 rounded px-2 ${
                      isActive
                        ? 'bg-[#C8FF3E]/15 text-[#F4F2EC]'
                        : 'text-[#8C93A1]'
                    }`}
                  >
                    <span
                      className={`w-5 shrink-0 select-none text-end text-[11px] ${
                        isActive ? 'font-bold text-[#C8FF3E]' : 'text-[#4B5260]'
                      }`}
                    >
                      {line}
                    </span>
                    <span className="whitespace-pre">{code}</span>
                  </div>
                );
              })}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
