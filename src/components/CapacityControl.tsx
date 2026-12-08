import { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { MAX_CAPACITY, validateCapacityInput } from '../algorithm/validation';
import type { Translations } from '../i18n/translations';

interface CapacityControlProps {
  capacity: number;
  onChangeCapacity: (nextCapacity: number) => void;
  t: Translations;
}

export function CapacityControl({
  capacity,
  onChangeCapacity,
  t,
}: CapacityControlProps) {
  const [rawInput, setRawInput] = useState<string>(String(capacity));
  const [errorKey, setErrorKey] = useState<string | null>(null);

  useEffect(() => {
    setRawInput(String(capacity));
    setErrorKey(null);
  }, [capacity]);

  const handleNumberChange = (val: string) => {
    setRawInput(val);
    const result = validateCapacityInput(val);
    if (result.valid && result.parsed !== undefined) {
      setErrorKey(null);
      onChangeCapacity(result.parsed);
    } else {
      setErrorKey(result.error ?? 'capacityInvalid');
    }
  };

  const handleBlur = () => {
    if (errorKey) {
      setRawInput(String(capacity));
      setErrorKey(null);
    }
  };

  return (
    <section className="lab-panel rounded-lg p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#38E1FF]/25 bg-[#38E1FF]/10 text-[#38E1FF]">
            <Scale className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#F4F2EC]">
              {t.capacityPanel.title}
            </h2>
            <p className="text-xs text-[#6C7382]">{t.capacityPanel.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <label htmlFor="capacity-number-input" className="sr-only">
            {t.capacityPanel.label}
          </label>
          <input
            id="capacity-number-input"
            name="capacity"
            type="number"
            inputMode="numeric"
            autoComplete="off"
            min={0}
            max={MAX_CAPACITY}
            step={1}
            value={rawInput}
            onChange={(e) => handleNumberChange(e.target.value)}
            onBlur={handleBlur}
            aria-invalid={Boolean(errorKey)}
            aria-describedby={errorKey ? 'capacity-error' : 'capacity-hint'}
            className="font-mono-num min-h-[38px] w-16 rounded-md border border-[var(--border-medium)] bg-[#0E1116] px-2 py-1.5 text-center text-sm font-bold text-[#C8FF3E] focus:border-[#C8FF3E] sm:w-18"
          />
          <span className="font-mono-num text-xs text-[#6C7382]">
            {t.capacityPanel.unit}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="capacity-range-input" className="sr-only">
          {t.capacityPanel.label}
        </label>
        <input
          id="capacity-range-input"
          type="range"
          min={0}
          max={MAX_CAPACITY}
          step={1}
          value={capacity}
          onChange={(e) => {
            const next = Number(e.target.value);
            setRawInput(String(next));
            setErrorKey(null);
            onChangeCapacity(next);
          }}
          className="lab-range w-full"
        />
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#6C7382]">
          <span className="font-mono-num">0</span>
          <span id="capacity-hint">{t.capacityPanel.maxHint}</span>
          <span className="font-mono-num">{MAX_CAPACITY}</span>
        </div>
      </div>

      {errorKey && (
        <p
          id="capacity-error"
          role="alert"
          className="mt-2 rounded border border-[#FF6B57]/35 bg-[#FF6B57]/10 px-2.5 py-1.5 text-xs text-[#FF8C7C]"
        >
          {t.validation[errorKey as keyof Translations['validation']]}
        </p>
      )}
    </section>
  );
}
