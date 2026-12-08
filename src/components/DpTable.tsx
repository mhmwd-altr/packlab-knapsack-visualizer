import { useMemo } from 'react';
import { Grid3X3 } from 'lucide-react';
import { isCellComputedAtStep } from '../algorithm/knapsack';
import type { KnapsackResult, KnapsackStep } from '../algorithm/types';
import type { Translations } from '../i18n/translations';

interface DpTableProps {
  result: KnapsackResult;
  step: KnapsackStep;
  onSelectStepIndex: (stepIndex: number) => void;
  t: Translations;
}

export function DpTable({
  result,
  step,
  onSelectStepIndex,
  t,
}: DpTableProps) {
  const { items, capacity, dpTable, steps } = result;

  // Map (row, col) -> compute step index for click-to-inspect
  const cellToStepMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of steps) {
      if (s.phase === 'compute') {
        map.set(`${s.row}:${s.col}`, s.index);
      }
    }
    return map;
  }, [steps]);

  const backtrackSet = useMemo(() => {
    const set = new Set<string>();
    for (const c of step.backtrackSoFar) {
      set.add(`${c.row}:${c.col}`);
    }
    return set;
  }, [step.backtrackSoFar]);

  const capacities = useMemo(
    () => Array.from({ length: capacity + 1 }, (_, w) => w),
    [capacity],
  );

  const isActiveCell = (r: number, c: number) =>
    step.phase !== 'init' && step.row === r && step.col === c;

  const isExcludeSource = (r: number, c: number) =>
    step.excludeCoord !== null &&
    step.excludeCoord.row === r &&
    step.excludeCoord.col === c;

  const isIncludeSource = (r: number, c: number) =>
    step.includeCoord !== null &&
    step.includeCoord.row === r &&
    step.includeCoord.col === c;

  const activeItem =
    step.itemIndex !== null ? result.items[step.itemIndex] ?? null : null;

  return (
    <section className="lab-panel min-w-0 max-w-full overflow-hidden rounded-lg p-3.5 sm:p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C8FF3E]/25 bg-[#C8FF3E]/10 text-[#C8FF3E]">
            <Grid3X3 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#F4F2EC]">
              {t.dpTable.title}
            </h2>
            <p className="text-xs text-[#6C7382]">{t.dpTable.subtitle}</p>
          </div>
        </div>

        {/* Compact Color Legend */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-[#A2A8B4]">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[2px] border border-[#C8FF3E] bg-[#C8FF3E]/30"
            />
            {t.dpTable.legendActive}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[2px] border border-[#38E1FF] bg-[#38E1FF]/25"
            />
            {t.dpTable.legendExclude}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[2px] border border-dashed border-[#52E5A8] bg-[#52E5A8]/20"
            />
            {t.dpTable.legendInclude}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[2px] border border-[#F5A623] bg-[#F5A623]/25"
            />
            {t.dpTable.legendBacktrack}
          </span>
        </div>
      </div>

      {/* Responsive Scrollable DP Matrix */}
      <div className="lab-scroll mt-4 w-full max-w-full overflow-x-auto overscroll-x-contain rounded-md border border-[var(--border-subtle)] bg-[#0B0D10]">
        <table className="w-full border-collapse text-center">
          <thead>
            <tr className="border-b border-[var(--border-medium)] bg-[#11141A]">
              <th
                scope="col"
                className="sticky start-0 z-20 min-w-[104px] max-w-[120px] border-e border-[var(--border-medium)] bg-[#11141A] px-2 py-2.5 text-start text-[11px] font-semibold uppercase tracking-wider text-[#8C93A1] sm:min-w-[148px] sm:max-w-none sm:px-3"
              >
                {t.dpTable.rowHeaderItem}
              </th>
              {capacities.map((w) => {
                const isColActive =
                  step.phase !== 'init' && step.col === w;
                return (
                  <th
                    key={w}
                    scope="col"
                    translate="no"
                    className={`font-mono-num min-w-[44px] px-1.5 py-2 text-xs font-semibold sm:min-w-[52px] sm:px-2 ${
                      isColActive
                        ? 'bg-[#C8FF3E]/12 text-[#C8FF3E]'
                        : 'text-[#8C93A1]'
                    }`}
                  >
                    <span className="text-[10px] font-normal opacity-60">
                      {t.dpTable.capacityHeader}=
                    </span>
                    {w}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {dpTable.map((rowValues, rowIdx) => {
              const item = rowIdx > 0 ? items[rowIdx - 1] : null;
              const isRowActive =
                step.phase !== 'init' && step.row === rowIdx;

              return (
                <tr
                  key={item ? item.id : 'base-row'}
                  className="border-b border-[var(--border-subtle)] last:border-b-0"
                >
                  {/* Sticky Item Row Header */}
                  <th
                    scope="row"
                    className={`sticky start-0 z-10 max-w-[120px] border-e border-[var(--border-medium)] px-2 py-2 text-start sm:max-w-none sm:px-3 ${
                      isRowActive ? 'bg-[#1A2018]' : 'bg-[#101319]'
                    }`}
                  >
                    {item ? (
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                          style={{ backgroundColor: item.color }}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono-num text-[10px] text-[#6C7382]">
                              {rowIdx}
                            </span>
                            <span className="truncate text-xs font-semibold text-[#F4F2EC]">
                              {item.name}
                            </span>
                          </div>
                          <div
                            dir="ltr"
                            className="font-mono-num text-[10px] text-[#8C93A1]"
                          >
                            w:{item.weight} · v:{item.value}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <span className="font-mono-num text-xs font-medium text-[#6C7382]">
                        {t.dpTable.baseRowLabel}
                      </span>
                    )}
                  </th>

                  {/* DP Value Cells */}
                  {rowValues.map((val, colIdx) => {
                    const computed = isCellComputedAtStep(rowIdx, colIdx, step);
                    const active = isActiveCell(rowIdx, colIdx);
                    const excludeRef = isExcludeSource(rowIdx, colIdx);
                    const includeRef = isIncludeSource(rowIdx, colIdx);
                    const inBacktrack = backtrackSet.has(`${rowIdx}:${colIdx}`);
                    const onCrosshair =
                      step.phase !== 'init' &&
                      (step.row === rowIdx || step.col === colIdx);

                    const computeStepIdx = cellToStepMap.get(`${rowIdx}:${colIdx}`);
                    const canClick = computed && computeStepIdx !== undefined;

                    let cellClass =
                      'border-transparent bg-transparent text-[#6C7382]';

                    if (!computed) {
                      cellClass =
                        'border-transparent bg-[#0D1015] text-[#353B46]';
                    } else if (active) {
                      cellClass =
                        'border-[#C8FF3E] bg-[#C8FF3E]/20 text-[#F4F2EC] shadow-[inset_0_0_0_1px_rgba(200,255,62,0.4)] font-bold scale-[1.03] z-[5]';
                    } else if (includeRef) {
                      cellClass =
                        'border-dashed border-[#52E5A8] bg-[#52E5A8]/15 text-[#DDFDF0] font-semibold';
                    } else if (excludeRef) {
                      cellClass =
                        'border-[#38E1FF] bg-[#38E1FF]/15 text-[#E0FAFF] font-semibold';
                    } else if (inBacktrack) {
                      cellClass =
                        'border-[#F5A623]/75 bg-[#F5A623]/15 text-[#FFE5B4] font-semibold';
                    } else if (onCrosshair) {
                      cellClass =
                        'border-transparent bg-white/[0.035] text-[#D8DAE0]';
                    } else if (rowIdx === 0 || colIdx === 0) {
                      cellClass =
                        'border-transparent bg-white/[0.015] text-[#6C7382]';
                    } else {
                      cellClass =
                        'border-transparent bg-[#12161E]/70 text-[#C8CDD6]';
                    }

                    const microTag = active
                      ? step.decision === 'take'
                        ? 'TAKE'
                        : step.decision === 'cannot_fit'
                          ? 'HEAVY'
                          : step.decision === 'skip' || step.decision === 'tie_skip'
                            ? 'SKIP'
                            : step.decision === 'backtrack_take'
                              ? 'PICK'
                              : null
                      : includeRef && activeItem
                        ? `+${activeItem.value}`
                        : excludeRef
                          ? 'PREV'
                          : null;

                    return (
                      <td
                        key={colIdx}
                        className="border-e border-[var(--border-subtle)] p-1 last:border-e-0"
                      >
                        <button
                          type="button"
                          disabled={!canClick}
                          onClick={() => {
                            if (computeStepIdx !== undefined) {
                              onSelectStepIndex(computeStepIdx);
                            }
                          }}
                          title={
                            canClick
                              ? `DP[${rowIdx}][${colIdx}] = ${val} — ${t.dpTable.clickToInspect}`
                              : `DP[${rowIdx}][${colIdx}]`
                          }
                          aria-label={`DP row ${rowIdx} capacity ${colIdx}: ${
                            computed ? val : 'not yet computed'
                          }`}
                          className={`dp-cell font-mono-num relative flex h-11 w-full min-w-[40px] flex-col items-center justify-center rounded border text-xs sm:min-w-[44px] sm:text-sm ${cellClass} ${
                            canClick
                              ? 'dp-cell-interactive cursor-pointer'
                              : 'cursor-default'
                          }`}
                        >
                          <span>{computed ? val : '·'}</span>
                          {microTag && (
                            <span
                              dir="ltr"
                              translate="no"
                              className={`text-[9px] leading-none font-bold tracking-tight ${
                                active
                                  ? 'text-[#C8FF3E]'
                                  : includeRef
                                    ? 'text-[#52E5A8]'
                                    : 'text-[#38E1FF]'
                              }`}
                            >
                              {microTag}
                            </span>
                          )}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {(items.length === 0 || capacity === 0) && (
        <p className="mt-3 text-center text-xs text-[#8C93A1]">
          {t.dpTable.emptyTableHint}
        </p>
      )}
    </section>
  );
}
