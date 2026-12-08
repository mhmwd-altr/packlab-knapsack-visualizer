import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  FastForward,
  PackageCheck,
  PackageX,
  Scale,
  Gauge,
} from 'lucide-react';
import type { KnapsackResult } from '../algorithm/types';
import type { Translations } from '../i18n/translations';

interface OptimalSolutionProps {
  result: KnapsackResult;
  isComplete: boolean;
  onJumpToEnd: () => void;
  t: Translations;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function OptimalSolution({
  result,
  isComplete,
  onJumpToEnd,
  t,
}: OptimalSolutionProps) {
  const prefersReducedMotion = useReducedMotion();
  const {
    capacity,
    maxValue,
    totalWeight,
    remainingCapacity,
    selectedItems,
    rejectedItems,
  } = result;

  const utilizationPct =
    capacity > 0 ? Math.round((totalWeight / capacity) * 100) : 0;

  return (
    <section
      id="solution"
      aria-labelledby="solution-heading"
      className="lab-panel min-w-0 max-w-full scroll-mt-20 overflow-hidden rounded-lg p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#C8FF3E]/35 bg-[#C8FF3E]/12 text-[#C8FF3E]">
            <Award className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="solution-heading"
              className="font-display text-lg font-bold text-[#F4F2EC]"
            >
              {t.solution.title}
            </h2>
            <p className="text-xs text-[#8C93A1]">{t.solution.subtitle}</p>
          </div>
        </div>

        {!isComplete && (
          <button
            type="button"
            onClick={onJumpToEnd}
            className="lab-btn lab-btn-hover inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#C8FF3E]/40 bg-[#C8FF3E]/12 px-3 py-1.5 text-xs font-semibold text-[#C8FF3E] hover:bg-[#C8FF3E]/20"
          >
            <FastForward className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            {t.solution.revealNow}
          </button>
        )}
      </div>

      {!isComplete && (
        <div className="mt-4 rounded-md border border-[#38E1FF]/25 bg-[#38E1FF]/[0.06] px-3.5 py-2 text-xs text-[#B6F4FF]">
          {t.solution.inProgressBanner}
        </div>
      )}

      {/* 4 KPI Summary Cards */}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-md border border-[#C8FF3E]/30 bg-[#141A15] p-3.5">
          <div className="flex items-center justify-between text-xs text-[#A2A8B4]">
            <span>{t.solution.optimalValue}</span>
            <Award className="h-3.5 w-3.5 text-[#C8FF3E]" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-2xl font-bold text-[#C8FF3E]">
            {maxValue}
          </p>
        </div>

        <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-3.5">
          <div className="flex items-center justify-between text-xs text-[#A2A8B4]">
            <span>{t.solution.totalWeight}</span>
            <Scale className="h-3.5 w-3.5 text-[#38E1FF]" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-2xl font-bold text-[#F4F2EC]">
            {totalWeight}{' '}
            <span className="text-sm font-normal text-[#6C7382]">
              / {capacity}
            </span>
          </p>
        </div>

        <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-3.5">
          <div className="flex items-center justify-between text-xs text-[#A2A8B4]">
            <span>{t.solution.remainingCapacity}</span>
            <PackageCheck className="h-3.5 w-3.5 text-[#52E5A8]" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-2xl font-bold text-[#F4F2EC]">
            {remainingCapacity}
          </p>
        </div>

        <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-3.5">
          <div className="flex items-center justify-between text-xs text-[#A2A8B4]">
            <span>{t.solution.utilization}</span>
            <Gauge className="h-3.5 w-3.5 text-[#F5A623]" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-2xl font-bold text-[#F4F2EC]">
            {utilizationPct}%
          </p>
        </div>
      </div>

      {/* Visual Knapsack Capacity Allocation Bar */}
      <div className="mt-5 rounded-md border border-[var(--border-medium)] bg-[#0E1116] p-4">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#F4F2EC]">
            {t.solution.packVisualizerTitle}
          </span>
          <span dir="ltr" className="font-mono-num text-[#8C93A1]">
            {totalWeight} + {remainingCapacity} = {capacity} {t.solution.weightUnit}
          </span>
        </div>

        {capacity === 0 ? (
          <div className="hatch-pattern flex h-14 items-center justify-center rounded border border-dashed border-[var(--border-medium)] text-xs text-[#8C93A1]">
            {t.solution.zeroCapacityNotice}
          </div>
        ) : (
          <div
            role="img"
            aria-label={`Knapsack allocation: ${totalWeight} of ${capacity} weight used`}
            className="flex h-14 w-full overflow-hidden rounded-md border border-[var(--border-medium)] bg-[#0B0D10]"
          >
            {selectedItems.map((item, idx) => {
              const widthPct = (item.weight / capacity) * 100;
              return (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'scale(0.94)' }
                  }
                  animate={{ opacity: 1, transform: 'scale(1)' }}
                  transition={{
                    duration: 0.22,
                    delay: prefersReducedMotion ? 0 : idx * 0.045,
                    ease: EASE_OUT,
                  }}
                  style={{
                    width: `${widthPct}%`,
                    backgroundColor: item.color,
                  }}
                  title={`${item.name}: ${item.weight} ${t.solution.weightUnit}, ${item.value} ${t.solution.valuePrefix}`}
                  className="flex h-full min-w-0 flex-col items-center justify-center border-e border-[#0B0D10]/70 px-1 text-[#0B0D10] last:border-e-0 sm:px-1.5"
                >
                  {widthPct >= 14 ? (
                    <>
                      <span className="max-w-full truncate text-[11px] font-bold leading-tight sm:text-xs">
                        {item.name}
                      </span>
                      <span
                        dir="ltr"
                        translate="no"
                        className="font-mono-num text-[10px] font-semibold opacity-80"
                      >
                        w:{item.weight} · v:{item.value}
                      </span>
                    </>
                  ) : widthPct >= 7 ? (
                    <span
                      dir="ltr"
                      translate="no"
                      className="font-mono-num truncate text-[10px] font-bold"
                    >
                      {item.weight}
                    </span>
                  ) : null}
                </motion.div>
              );
            })}

            {remainingCapacity > 0 && (
              <div
                style={{ width: `${(remainingCapacity / capacity) * 100}%` }}
                className="hatch-pattern flex h-full min-w-0 flex-col items-center justify-center px-2 text-[#8C93A1]"
              >
                <span className="truncate text-[11px] font-medium">
                  {t.solution.emptySpaceLabel}
                </span>
                <span className="font-mono-num text-[10px]">
                  {remainingCapacity} {t.solution.weightUnit}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected vs. Rejected Items */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {/* Selected Items */}
        <div className="rounded-md border border-[#C8FF3E]/25 bg-[#0E1116] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8FF3E]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {t.solution.selectedTitle} ({selectedItems.length})
            </h3>
            <span dir="ltr" className="font-mono-num text-xs text-[#C8FF3E]">
              Σv = {maxValue}
            </span>
          </div>

          {selectedItems.length === 0 ? (
            <p className="text-xs text-[#6C7382]">{t.solution.noneSelected}</p>
          ) : (
            <ul className="space-y-2">
              {selectedItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between rounded border border-white/[0.06] bg-[#141918] px-3 py-2 text-xs"
                >
                  <span className="flex items-center gap-2 font-medium text-[#F4F2EC]">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-[2px]"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <span dir="ltr" className="font-mono-num text-[#A2A8B4]">
                    w:{item.weight} ·{' '}
                    <strong className="text-[#C8FF3E]">+{item.value}</strong>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Rejected Items */}
        <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C93A1]">
              <PackageX className="h-4 w-4" aria-hidden="true" />
              {t.solution.rejectedTitle} ({rejectedItems.length})
            </h3>
          </div>

          {rejectedItems.length === 0 ? (
            <p className="text-xs text-[#52E5A8]">{t.solution.noneRejected}</p>
          ) : (
            <ul className="space-y-2">
              {rejectedItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between rounded border border-white/[0.05] bg-[#11141A]/70 px-3 py-2 text-xs text-[#8C93A1]"
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-[2px] opacity-45"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </span>
                  <span dir="ltr" className="font-mono-num text-[#6C7382]">
                    w:{item.weight} · v:{item.value}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
