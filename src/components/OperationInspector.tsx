import {
  ArrowRight,
  Ban,
  CheckCircle2,
  CornerDownRight,
  GitBranch,
  Terminal,
} from 'lucide-react';
import type { KnapsackItem, KnapsackResult, KnapsackStep } from '../algorithm/types';
import type { Translations } from '../i18n/translations';

interface OperationInspectorProps {
  step: KnapsackStep;
  result: KnapsackResult;
  t: Translations;
}

export function OperationInspector({ step, result, t }: OperationInspectorProps) {
  const item: KnapsackItem | null =
    step.itemIndex !== null ? result.items[step.itemIndex] ?? null : null;

  const badgeMap: Record<KnapsackStep['decision'], { label: string; cls: string }> = {
    init: {
      label: t.inspector.decisionInit,
      cls: 'border-white/20 bg-white/10 text-[#F4F2EC]',
    },
    take: {
      label: t.inspector.decisionTake,
      cls: 'border-[#C8FF3E]/50 bg-[#C8FF3E]/15 text-[#C8FF3E]',
    },
    skip: {
      label: t.inspector.decisionSkip,
      cls: 'border-[#38E1FF]/45 bg-[#38E1FF]/15 text-[#38E1FF]',
    },
    tie_skip: {
      label: t.inspector.decisionTieSkip,
      cls: 'border-[#38E1FF]/45 bg-[#38E1FF]/15 text-[#38E1FF]',
    },
    cannot_fit: {
      label: t.inspector.decisionCannotFit,
      cls: 'border-[#F5A623]/45 bg-[#F5A623]/15 text-[#F5A623]',
    },
    backtrack_take: {
      label: t.inspector.decisionBacktrackTake,
      cls: 'border-[#C8FF3E]/50 bg-[#C8FF3E]/15 text-[#C8FF3E]',
    },
    backtrack_skip: {
      label: t.inspector.decisionBacktrackSkip,
      cls: 'border-white/20 bg-white/10 text-[#A2A8B4]',
    },
    complete: {
      label: t.inspector.decisionComplete,
      cls: 'border-[#C8FF3E]/60 bg-[#C8FF3E]/20 text-[#C8FF3E]',
    },
  };

  let explanation = t.inspector.explainInit;
  if (step.decision === 'cannot_fit' && item) {
    explanation = t.inspector.explainCannotFit(
      item.name,
      item.weight,
      step.col,
      step.excludeValue,
    );
  } else if (step.decision === 'take' && item && step.includeValue !== null) {
    const prevRem = step.includeValue - item.value;
    explanation = t.inspector.explainTake(
      item.name,
      item.value,
      prevRem,
      step.includeValue,
      step.excludeValue,
    );
  } else if (step.decision === 'skip' && item && step.includeValue !== null) {
    explanation = t.inspector.explainSkip(
      item.name,
      step.includeValue,
      step.excludeValue,
    );
  } else if (step.decision === 'tie_skip' && item) {
    explanation = t.inspector.explainTieSkip(item.name, step.chosenValue);
  } else if (step.decision === 'backtrack_take' && item && step.includeCoord) {
    explanation = t.inspector.explainBacktrackTake(
      item.name,
      step.row,
      step.col,
      step.includeCoord.col,
    );
  } else if (step.decision === 'backtrack_skip' && item) {
    explanation = t.inspector.explainBacktrackSkip(item.name, step.row, step.col);
  } else if (step.decision === 'complete') {
    explanation = t.inspector.explainComplete(
      result.maxValue,
      result.selectedItems.length,
      result.totalWeight,
      result.capacity,
    );
  }

  const badge = badgeMap[step.decision];
  const isComputeOrBacktrack = step.phase === 'compute' || step.phase === 'backtrack';
  const excludeWon =
    step.decision === 'skip' ||
    step.decision === 'tie_skip' ||
    step.decision === 'cannot_fit' ||
    step.decision === 'backtrack_skip';
  const includeWon =
    step.decision === 'take' || step.decision === 'backtrack_take';

  return (
    <section
      aria-live="polite"
      className="lab-panel min-w-0 max-w-full overflow-hidden rounded-lg p-3.5 sm:p-4"
    >
      {/* Top Row: Target Cell + Item Chip + Decision Badge */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A2A8B4]">
            <Terminal className="h-3.5 w-3.5 text-[#C8FF3E]" aria-hidden="true" />
            <span>{t.inspector.title}</span>
          </div>

          <span
            dir="ltr"
            translate="no"
            className="font-mono-num rounded border border-[var(--border-medium)] bg-[#0E1116] px-2 py-0.5 text-xs font-semibold text-[#F4F2EC]"
          >
            DP[{step.row}][{step.col}] ={' '}
            <span className="text-[#C8FF3E]">{step.chosenValue}</span>
          </span>

          {item && (
            <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[#0E1116] px-2 py-0.5 text-xs text-[#F4F2EC]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-[2px]"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium">{item.name}</span>
              <span dir="ltr" className="font-mono-num text-[11px] text-[#8C93A1]">
                (w={item.weight}, v={item.value})
              </span>
            </span>
          )}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 text-xs font-semibold ${badge.cls}`}
        >
          {step.decision === 'take' ||
          step.decision === 'backtrack_take' ||
          step.decision === 'complete' ? (
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : step.decision === 'cannot_fit' ? (
            <Ban className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {badge.label}
        </span>
      </div>

      {/* Formula Comparison Cards (during compute & backtrack steps) */}
      {isComputeOrBacktrack && item && (
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {/* Exclude Branch */}
          <div
            className={`rounded-md border px-3 py-2.5 ${
              excludeWon
                ? 'border-[#38E1FF]/55 bg-[#38E1FF]/[0.08]'
                : 'border-[var(--border-subtle)] bg-[#0E1116]/90 opacity-75'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#38E1FF]">
                {t.inspector.excludeBranch}
              </span>
              <span className="font-mono-num text-base font-bold text-[#F4F2EC]">
                {step.excludeValue}
              </span>
            </div>
            <p dir="ltr" className="font-mono-num mt-1 text-[11px] text-[#8C93A1]">
              DP[{step.row - 1}][{step.col}] = {step.excludeValue}
            </p>
          </div>

          {/* Include Branch */}
          <div
            className={`rounded-md border px-3 py-2.5 ${
              step.includeValue === null
                ? 'border-[#F5A623]/35 bg-[#F5A623]/[0.06]'
                : includeWon
                  ? 'border-[#C8FF3E]/55 bg-[#C8FF3E]/[0.08]'
                  : 'border-[var(--border-subtle)] bg-[#0E1116]/90 opacity-75'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span
                className={`font-medium ${
                  step.includeValue === null ? 'text-[#F5A623]' : 'text-[#C8FF3E]'
                }`}
              >
                {t.inspector.includeBranch}
              </span>
              {step.includeValue === null ? (
                <span className="font-mono-num text-xs font-semibold text-[#F5A623]">
                  {t.inspector.cannotFitTag}
                </span>
              ) : (
                <span className="font-mono-num text-base font-bold text-[#C8FF3E]">
                  {step.includeValue}
                </span>
              )}
            </div>
            {step.includeValue === null ? (
              <p dir="ltr" className="font-mono-num mt-1 text-[11px] text-[#F5A623]/85">
                weight ({item.weight}) &gt; w ({step.col})
              </p>
            ) : (
              <p dir="ltr" className="font-mono-num mt-1 text-[11px] text-[#8C93A1]">
                {item.value} + DP[{step.row - 1}][{step.col - item.weight}] (
                {step.includeValue - item.value}) = {step.includeValue}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Human-Readable Explanation */}
      <div className="mt-3 flex items-start gap-2 rounded-md border border-[var(--border-subtle)] bg-[#0E1116] px-3 py-2 text-xs leading-relaxed text-[#D8DAE0]">
        {step.phase === 'backtrack' ? (
          <CornerDownRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5A623]"
            aria-hidden="true"
          />
        ) : (
          <ArrowRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8FF3E] rtl:rotate-180"
            aria-hidden="true"
          />
        )}
        <p>{explanation}</p>
      </div>
    </section>
  );
}
