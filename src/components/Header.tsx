import { Languages, Layers } from 'lucide-react';
import type { Language, Translations } from '../i18n/translations';
import { PRESETS } from '../algorithm/presets';

interface HeaderProps {
  t: Translations;
  lang: Language;
  onToggleLanguage: () => void;
  activePresetId: string | null;
  onSelectPreset: (presetId: string) => void;
}

export function Header({
  t,
  lang,
  onToggleLanguage,
  activePresetId,
  onSelectPreset,
}: HeaderProps) {
  const presetLabels: Record<string, string> = {
    expedition: t.presets.expedition,
    benchmark: t.presets.benchmark,
    'greedy-trap': t.presets.greedyTrap,
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b border-[var(--border-subtle)] bg-[#0B0D10]/92 backdrop-blur-md">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#C8FF3E] focus:px-3.5 focus:py-2 focus:text-xs focus:font-bold focus:text-[#0B0D10]"
      >
        {t.nav.skipToMain}
      </a>

      <div className="safe-px mx-auto max-w-[1440px] py-2.5 sm:py-3">
        {/* Top Row: Brand + Desktop Nav + Language Toggle */}
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="#workspace"
            className="group flex min-w-0 items-center gap-2.5 focus-visible:rounded-md sm:gap-3"
          >
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C8FF3E]/35 bg-[#C8FF3E]/10">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="text-[#C8FF3E]"
              >
                <rect
                  x="2.5"
                  y="2.5"
                  width="6"
                  height="6"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <rect
                  x="11.5"
                  y="2.5"
                  width="6"
                  height="6"
                  rx="1"
                  fill="currentColor"
                />
                <rect
                  x="2.5"
                  y="11.5"
                  width="6"
                  height="6"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                />
                <rect
                  x="11.5"
                  y="11.5"
                  width="6"
                  height="6"
                  rx="1"
                  stroke="#38E1FF"
                  strokeWidth="1.6"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  translate="no"
                  className="font-display text-base font-extrabold tracking-wider text-[#F4F2EC]"
                >
                  {t.brand.name}
                </span>
                <span
                  translate="no"
                  className="font-mono-num hidden rounded border border-[#C8FF3E]/30 bg-[#C8FF3E]/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-widest text-[#C8FF3E] sm:inline-block"
                >
                  {t.brand.badge}
                </span>
              </div>
              <p className="truncate text-[11px] text-[#8C93A1] sm:text-xs">
                {t.brand.tagline}
              </p>
            </div>
          </a>

          {/* Desktop Section Anchors */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <a
              href="#workspace"
              className="lab-btn rounded-md px-3 py-1.5 text-xs font-medium text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
            >
              {t.nav.workspace}
            </a>
            <a
              href="#solution"
              className="lab-btn rounded-md px-3 py-1.5 text-xs font-medium text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
            >
              {t.nav.solution}
            </a>
            <a
              href="#guide"
              className="lab-btn rounded-md px-3 py-1.5 text-xs font-medium text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
            >
              {t.nav.guide}
            </a>
          </nav>

          {/* Desktop Presets + Language Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label={t.presets.label}
              className="hidden items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[#11141A] p-1 md:flex"
            >
              <span className="hidden items-center gap-1 px-2 text-[11px] font-medium text-[#6C7382] xl:inline-flex">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                {t.presets.label}
              </span>
              {PRESETS.map((preset) => {
                const isActive = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectPreset(preset.id)}
                    className={`lab-btn min-h-[30px] rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                      isActive
                        ? 'bg-[#C8FF3E] font-semibold text-[#0B0D10]'
                        : 'text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]'
                    }`}
                  >
                    {presetLabels[preset.id] ?? preset.id}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={t.nav.languageLabel}
              title={t.nav.languageLabel}
              className="lab-btn lab-btn-hover inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[var(--border-medium)] bg-[#171B23] px-3 py-1.5 text-xs font-semibold text-[#F4F2EC] hover:border-[#C8FF3E]/50"
            >
              <Languages className="h-3.5 w-3.5 text-[#38E1FF]" aria-hidden="true" />
              <span>{t.nav.languageToggle}</span>
              <span className="sr-only">
                {lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Small-Tablet Secondary Row: Presets + Quick Section Links (zero overflow at 320px) */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 md:hidden">
          <div
            role="group"
            aria-label={t.presets.label}
            className="lab-scroll flex max-w-full items-center gap-1 overflow-x-auto overscroll-x-contain rounded-md border border-[var(--border-subtle)] bg-[#11141A] p-1"
          >
            {PRESETS.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectPreset(preset.id)}
                  className={`lab-btn min-h-[32px] shrink-0 rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                    isActive
                      ? 'bg-[#C8FF3E] font-semibold text-[#0B0D10]'
                      : 'text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]'
                  }`}
                >
                  {presetLabels[preset.id] ?? preset.id}
                </button>
              );
            })}
          </div>

          <nav
            aria-label="Section quick links"
            className="flex items-center gap-1 text-[11px]"
          >
            <a
              href="#workspace"
              className="lab-btn rounded px-2 py-1 text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
            >
              {t.nav.workspace}
            </a>
            <a
              href="#solution"
              className="lab-btn rounded px-2 py-1 text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
            >
              {t.nav.solution}
            </a>
            <a
              href="#guide"
              className="lab-btn rounded px-2 py-1 text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
            >
              {t.nav.guide}
            </a>
          </nav>
        </div>
      </div>

      {/* Subtle top scanline accent */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C8FF3E]/30 to-transparent"
      />
    </header>
  );
}
