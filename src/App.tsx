import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { solveKnapsack } from './algorithm/knapsack';
import { PRESETS } from './algorithm/presets';
import type { KnapsackItem } from './algorithm/types';
import { AlgorithmControls, SPEED_OPTIONS } from './components/AlgorithmControls';
import { AlgorithmGuide } from './components/AlgorithmGuide';
import { CapacityControl } from './components/CapacityControl';
import { DpTable } from './components/DpTable';
import { Header } from './components/Header';
import { ItemsManager } from './components/ItemsManager';
import { OperationInspector } from './components/OperationInspector';
import { OptimalSolution } from './components/OptimalSolution';
import { TRANSLATIONS, type Language } from './i18n/translations';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function App() {
  const prefersReducedMotion = useReducedMotion();

  const [lang, setLang] = useState<Language>('en');
  const [activePresetId, setActivePresetId] = useState<string | null>(PRESETS[0].id);
  const [items, setItems] = useState<KnapsackItem[]>(() =>
    PRESETS[0].items.map((item) => ({ ...item })),
  );
  const [capacity, setCapacity] = useState<number>(PRESETS[0].capacity);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(SPEED_OPTIONS[1].ms);

  const t = TRANSLATIONS[lang];

  // Sync document dir and lang for proper RTL / LTR behavior
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  // Single source of truth: pure DP solver produces table, trace steps, and final optimal pack
  const result = useMemo(
    () => solveKnapsack(items, capacity),
    [items, capacity],
  );

  const maxStepIndex = Math.max(0, result.steps.length - 1);
  const safeStepIndex = Math.min(stepIndex, maxStepIndex);
  const currentStep = result.steps[safeStepIndex] ?? result.steps[0];
  const isComplete = currentStep.phase === 'complete';

  // Auto-playback interval
  useEffect(() => {
    if (!isRunning) return;
    if (safeStepIndex >= maxStepIndex) {
      setIsRunning(false);
      return;
    }

    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= maxStepIndex) {
          setIsRunning(false);
          return maxStepIndex;
        }
        const next = prev + 1;
        if (next >= maxStepIndex) {
          setIsRunning(false);
        }
        return next;
      });
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [isRunning, speedMs, safeStepIndex, maxStepIndex]);

  const stopAndResetPlayback = useCallback(() => {
    setIsRunning(false);
    setStepIndex(0);
  }, []);

  const handleSelectPreset = useCallback((presetId: string) => {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setItems(preset.items.map((item) => ({ ...item })));
    setCapacity(preset.capacity);
    setIsRunning(false);
    setStepIndex(0);
  }, []);

  const handleChangeCapacity = useCallback(
    (nextCap: number) => {
      setActivePresetId(null);
      setCapacity(nextCap);
      stopAndResetPlayback();
    },
    [stopAndResetPlayback],
  );

  const handleAddItem = useCallback(
    (newItem: Omit<KnapsackItem, 'id'>) => {
      const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setActivePresetId(null);
      setItems((prev) => [...prev, { ...newItem, id }]);
      stopAndResetPlayback();
    },
    [stopAndResetPlayback],
  );

  const handleUpdateItem = useCallback(
    (id: string, patch: Omit<KnapsackItem, 'id'>) => {
      setActivePresetId(null);
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      );
      stopAndResetPlayback();
    },
    [stopAndResetPlayback],
  );

  const handleDeleteItem = useCallback(
    (id: string) => {
      setActivePresetId(null);
      setItems((prev) => prev.filter((item) => item.id !== id));
      stopAndResetPlayback();
    },
    [stopAndResetPlayback],
  );

  const handleStartOrToggle = useCallback(() => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    if (safeStepIndex >= maxStepIndex) {
      setStepIndex(0);
    }
    setIsRunning(true);
  }, [isRunning, safeStepIndex, maxStepIndex]);

  const handleRunAuto = useCallback(() => {
    if (safeStepIndex >= maxStepIndex) {
      setStepIndex(0);
    }
    setIsRunning(true);
  }, [safeStepIndex, maxStepIndex]);

  const handlePrevStep = useCallback(() => {
    setIsRunning(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNextStep = useCallback(() => {
    setIsRunning(false);
    setStepIndex((prev) => Math.min(maxStepIndex, prev + 1));
  }, [maxStepIndex]);

  const handleJumpToEnd = useCallback(() => {
    setIsRunning(false);
    setStepIndex(maxStepIndex);
  }, [maxStepIndex]);

  const handleScrubStep = useCallback(
    (next: number) => {
      setIsRunning(false);
      setStepIndex(Math.max(0, Math.min(maxStepIndex, next)));
    },
    [maxStepIndex],
  );

  // Keyboard shortcuts (zero animation delay; ignored inside form controls)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleStartOrToggle();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (lang === 'ar') {
          handlePrevStep();
        } else {
          handleNextStep();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (lang === 'ar') {
          handleNextStep();
        } else {
          handlePrevStep();
        }
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        stopAndResetPlayback();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lang, handleStartOrToggle, handleNextStep, handlePrevStep, stopAndResetPlayback]);

  const selectedIdsSet = useMemo(
    () => new Set(currentStep.selectedIdsSoFar),
    [currentStep.selectedIdsSoFar],
  );

  const showFinalStatuses =
    currentStep.phase === 'backtrack' || currentStep.phase === 'complete';

  const reveal = (delay: number) => ({
    initial: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, transform: 'translateY(8px)' },
    animate: { opacity: 1, transform: 'translateY(0px)' },
    transition: {
      duration: 0.24,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE_OUT,
    },
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-transparent text-[#F4F2EC]">
        <Header
          t={t}
          lang={lang}
          onToggleLanguage={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
        />

        <main
          id="main-content"
          className="safe-px mx-auto max-w-[1440px] space-y-5 py-5 sm:space-y-6 sm:py-6 lg:py-8"
        >
          {/* Concise Scientific Lab Hero Strip */}
          <motion.section
            {...reveal(0)}
            className="lab-panel relative overflow-hidden rounded-lg p-4 sm:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 end-0 h-56 w-56 rounded-full bg-[#C8FF3E]/[0.06] blur-3xl"
            />
            <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="min-w-0 max-w-2xl">
                <div className="mb-2 inline-flex max-w-full flex-wrap items-center gap-2 rounded border border-[var(--border-medium)] bg-[#0E1116] px-2.5 py-1 text-[10px] font-medium text-[#A2A8B4] sm:text-[11px]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8FF3E]"
                  />
                  <span dir="ltr" translate="no" className="font-mono-num break-words">
                    max Σ vᵢxᵢ · s.t. Σ wᵢxᵢ ≤ W, xᵢ ∈ {'{0, 1}'}
                  </span>
                </div>
                <h1 className="font-display text-xl font-extrabold tracking-tight text-[#F4F2EC] sm:text-3xl">
                  {t.hero.title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[#A2A8B4]">
                  {t.hero.subtitle}
                </p>
              </div>

              {/* Compact Telemetry Readout */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:shrink-0">
                <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] px-3.5 py-2.5">
                  <div className="text-[11px] text-[#6C7382]">{t.hero.statItems}</div>
                  <div className="font-mono-num mt-0.5 text-lg font-bold text-[#F4F2EC]">
                    {items.length}
                  </div>
                </div>
                <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] px-3.5 py-2.5">
                  <div className="text-[11px] text-[#6C7382]">{t.hero.statCapacity}</div>
                  <div className="font-mono-num mt-0.5 text-lg font-bold text-[#C8FF3E]">
                    {capacity}
                  </div>
                </div>
                <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] px-3.5 py-2.5">
                  <div className="text-[11px] text-[#6C7382]">{t.hero.statSubproblems}</div>
                  <div className="font-mono-num mt-0.5 text-lg font-bold text-[#38E1FF]">
                    {(items.length + 1) * (capacity + 1)}
                  </div>
                </div>
                <div className="rounded-md border border-[var(--border-subtle)] bg-[#0E1116] px-3.5 py-2.5">
                  <div className="text-[11px] text-[#6C7382]">{t.hero.statComplexity}</div>
                  <div dir="ltr" className="font-mono-num mt-0.5 text-lg font-bold text-[#F4F2EC]">
                    O(n·W)
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Primary Interactive Laboratory Workspace */}
          <div
            id="workspace"
            className="grid scroll-mt-20 items-start gap-6 xl:grid-cols-12"
          >
            {/* Left / Start Column: Capacity & Items Inventory */}
            <motion.aside
              {...reveal(0.05)}
              className="min-w-0 space-y-5 xl:col-span-4 2xl:col-span-3"
            >
              <CapacityControl
                capacity={capacity}
                onChangeCapacity={handleChangeCapacity}
                t={t}
              />

              <ItemsManager
                items={items}
                capacity={capacity}
                activeItemIndex={currentStep.itemIndex}
                selectedIds={selectedIdsSet}
                showFinalStatuses={showFinalStatuses}
                onAddItem={handleAddItem}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
                t={t}
              />
            </motion.aside>

            {/* Right / End Column: Controls, Live Operation Inspector, DP Matrix */}
            <motion.div
              {...reveal(0.1)}
              className="min-w-0 space-y-5 xl:col-span-8 2xl:col-span-9"
            >
              <AlgorithmControls
                stepIndex={safeStepIndex}
                totalSteps={result.steps.length}
                phase={currentStep.phase}
                isRunning={isRunning}
                speedMs={speedMs}
                onStartOrToggle={handleStartOrToggle}
                onRunAuto={handleRunAuto}
                onPrevStep={handlePrevStep}
                onNextStep={handleNextStep}
                onReset={stopAndResetPlayback}
                onJumpToEnd={handleJumpToEnd}
                onScrubStep={handleScrubStep}
                onChangeSpeed={setSpeedMs}
                t={t}
              />

              <OperationInspector step={currentStep} result={result} t={t} />

              <DpTable
                result={result}
                step={currentStep}
                onSelectStepIndex={handleScrubStep}
                t={t}
              />
            </motion.div>
          </div>

          {/* Optimal Solution & Visual Packing */}
          <motion.div {...reveal(0.14)}>
            <OptimalSolution
              result={result}
              isComplete={isComplete}
              onJumpToEnd={handleJumpToEnd}
              t={t}
            />
          </motion.div>

          {/* Educational Guide & Live Pseudocode */}
          <motion.div {...reveal(0.18)}>
            <AlgorithmGuide currentStep={currentStep} t={t} />
          </motion.div>
        </main>

        <footer className="mt-8 border-t border-[var(--border-subtle)] bg-[#0B0D10]/80 py-5">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 text-xs text-[#6C7382] sm:px-6">
            <span>{t.footer.note}</span>
            <span dir="ltr" className="font-mono-num">
              DP[n][W] = {result.maxValue} · W = {result.totalWeight}/{result.capacity}
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
