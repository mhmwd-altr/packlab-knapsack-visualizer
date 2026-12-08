import {
  FastForward,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Zap,
} from 'lucide-react';
import type { StepPhase } from '../algorithm/types';
import type { Translations } from '../i18n/translations';

export const SPEED_OPTIONS = [
  { label: '0.5×', ms: 1100 },
  { label: '1×', ms: 580 },
  { label: '2×', ms: 280 },
  { label: '4×', ms: 120 },
] as const;

interface AlgorithmControlsProps {
  stepIndex: number;
  totalSteps: number;
  phase: StepPhase;
  isRunning: boolean;
  speedMs: number;
  onStartOrToggle: () => void;
  onRunAuto: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onReset: () => void;
  onJumpToEnd: () => void;
  onScrubStep: (step: number) => void;
  onChangeSpeed: (ms: number) => void;
  t: Translations;
}

export function AlgorithmControls({
  stepIndex,
  totalSteps,
  phase,
  isRunning,
  speedMs,
  onStartOrToggle,
  onRunAuto,
  onPrevStep,
  onNextStep,
  onReset,
  onJumpToEnd,
  onScrubStep,
  onChangeSpeed,
  t,
}: AlgorithmControlsProps) {
  const maxStep = Math.max(0, totalSteps - 1);
  const progress = maxStep > 0 ? stepIndex / maxStep : 1;
  const isAtStart = stepIndex === 0;
  const isAtEnd = stepIndex >= maxStep;

  const phaseMeta: Record<StepPhase, { label: string; style: string }> = {
    init: {
      label: t.controls.phaseInit,
      style: 'border-white/15 bg-white/5 text-[#A2A8B4]',
    },
    compute: {
      label: t.controls.phaseCompute,
      style: 'border-[#38E1FF]/35 bg-[#38E1FF]/12 text-[#38E1FF]',
    },
    backtrack: {
      label: t.controls.phaseBacktrack,
      style: 'border-[#F5A623]/35 bg-[#F5A623]/12 text-[#F5A623]',
    },
    complete: {
      label: t.controls.phaseComplete,
      style: 'border-[#C8FF3E]/40 bg-[#C8FF3E]/15 text-[#C8FF3E]',
    },
  };

  const primaryLabel = isRunning
    ? t.controls.pause
    : isAtStart || isAtEnd
      ? t.controls.start
      : t.controls.resume;

  return (
    <section
      aria-label="Algorithm execution controls"
      className="lab-panel min-w-0 max-w-full overflow-hidden rounded-lg p-3.5 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Primary Transport Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onStartOrToggle}
            className="lab-btn lab-btn-hover inline-flex min-h-[38px] items-center gap-2 rounded-md bg-[#C8FF3E] px-4 py-2 text-xs font-bold text-[#0B0D10] hover:bg-[#d7ff6b]"
          >
            {isRunning ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
            <span>{primaryLabel}</span>
          </button>

          <div className="flex items-center rounded-md border border-[var(--border-medium)] bg-[#0E1116] p-0.5">
            <button
              type="button"
              onClick={onPrevStep}
              disabled={isAtStart}
              aria-label={t.controls.prevStep}
              title={t.controls.prevStep}
              className="lab-btn inline-flex min-h-[34px] items-center gap-1 rounded px-2.5 py-1.5 text-xs font-medium text-[#F4F2EC] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <SkipBack className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              <span className="hidden sm:inline">{t.controls.prevStep}</span>
            </button>
            <div className="h-4 w-[1px] bg-white/10" aria-hidden="true" />
            <button
              type="button"
              onClick={onNextStep}
              disabled={isAtEnd}
              aria-label={t.controls.nextStep}
              title={t.controls.nextStep}
              className="lab-btn inline-flex min-h-[34px] items-center gap-1 rounded px-2.5 py-1.5 text-xs font-medium text-[#F4F2EC] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <span className="hidden sm:inline">{t.controls.nextStep}</span>
              <SkipForward className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onRunAuto}
            className="lab-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#38E1FF]/35 bg-[#38E1FF]/10 px-3 py-1.5 text-xs font-semibold text-[#38E1FF] hover:bg-[#38E1FF]/18"
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.controls.runAuto}</span>
          </button>

          <button
            type="button"
            onClick={onJumpToEnd}
            disabled={isAtEnd}
            aria-label={t.controls.jumpToEnd}
            title={t.controls.jumpToEnd}
            className="lab-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border-medium)] bg-[#141820] px-3 py-1.5 text-xs font-medium text-[#F4F2EC] hover:border-white/25 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <FastForward className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span className="hidden md:inline">{t.controls.jumpToEnd}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            disabled={isAtStart && !isRunning}
            aria-label={t.controls.reset}
            title={t.controls.reset}
            className="lab-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[#0E1116] px-3 py-1.5 text-xs font-medium text-[#A2A8B4] hover:border-white/20 hover:text-[#F4F2EC] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.controls.reset}</span>
          </button>
        </div>

        {/* Speed Selector */}
        <div
          role="group"
          aria-label={t.controls.speedLabel}
          className="flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[#0E1116] p-1"
        >
          <span className="px-2 text-[11px] font-medium text-[#6C7382]">
            {t.controls.speedLabel}
          </span>
          {SPEED_OPTIONS.map((opt) => {
            const active = speedMs === opt.ms;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onChangeSpeed(opt.ms)}
                className={`lab-btn font-mono-num rounded px-2 py-1 text-xs font-semibold ${
                  active
                    ? 'bg-[#F4F2EC] text-[#0B0D10]'
                    : 'text-[#8C93A1] hover:bg-white/5 hover:text-[#F4F2EC]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Progress Track + Phase Readout */}
      <div className="mt-3.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold ${phaseMeta[phase].style}`}
            >
              {phaseMeta[phase].label}
            </span>
            <span className="hidden text-[11px] text-[#6C7382] lg:inline">
              {t.controls.keyboardHint}
            </span>
          </div>
          <span className="font-mono-num text-xs font-medium text-[#A2A8B4]">
            {t.controls.stepCounter}{' '}
            <strong className="text-[#F4F2EC]">{stepIndex}</strong> / {maxStep}
          </span>
        </div>

        {/* Interactive step scrubber with GPU scaleX fill */}
        <div className="relative flex items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-1.5 overflow-hidden rounded-full bg-white/[0.08]"
          >
            <div
              className="h-full origin-left bg-[#C8FF3E] rtl:origin-right"
              style={{
                transform: `scaleX(${progress})`,
                transition: 'transform 140ms linear',
              }}
            />
          </div>
          <label htmlFor="step-scrubber" className="sr-only">
            {t.controls.stepCounter}
          </label>
          <input
            id="step-scrubber"
            type="range"
            min={0}
            max={maxStep}
            value={stepIndex}
            onChange={(e) => onScrubStep(Number(e.target.value))}
            className="relative z-10 h-5 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-sm [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#C8FF3E] [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-sm [&::-webkit-slider-thumb]:bg-[#C8FF3E]"
          />
        </div>
      </div>
    </section>
  );
}
