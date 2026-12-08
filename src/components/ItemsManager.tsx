import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Package, Pencil, Plus, Trash2, X } from 'lucide-react';
import { ITEM_COLORS } from '../algorithm/presets';
import type { KnapsackItem, ValidationErrors } from '../algorithm/types';
import { MAX_ITEMS, validateItemInput } from '../algorithm/validation';
import type { Translations } from '../i18n/translations';

interface ItemsManagerProps {
  items: KnapsackItem[];
  capacity: number;
  activeItemIndex: number | null;
  selectedIds: ReadonlySet<string>;
  showFinalStatuses: boolean;
  onAddItem: (item: Omit<KnapsackItem, 'id'>) => void;
  onUpdateItem: (id: string, patch: Omit<KnapsackItem, 'id'>) => void;
  onDeleteItem: (id: string) => void;
  t: Translations;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ItemsManager({
  items,
  capacity,
  activeItemIndex,
  selectedIds,
  showFinalStatuses,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  t,
}: ItemsManagerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [formMode, setFormMode] = useState<'closed' | 'add' | 'edit'>('closed');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('2');
  const [value, setValue] = useState('25');
  const [color, setColor] = useState<string>(ITEM_COLORS[0]);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const weightRef = useRef<HTMLInputElement>(null);
  const valueRef = useRef<HTMLInputElement>(null);

  const openAddForm = () => {
    const nextColor = ITEM_COLORS[items.length % ITEM_COLORS.length];
    setFormMode('add');
    setEditingId(null);
    setName('');
    setWeight('2');
    setValue('25');
    setColor(nextColor);
    setErrors({});
  };

  const openEditForm = (item: KnapsackItem) => {
    setFormMode('edit');
    setEditingId(item.id);
    setName(item.name);
    setWeight(String(item.weight));
    setValue(String(item.value));
    setColor(item.color);
    setErrors({});
  };

  const closeForm = () => {
    setFormMode('closed');
    setEditingId(null);
    setErrors({});
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateItemInput(
      { name, weight, value },
      items,
      editingId ?? undefined,
    );
    if (!result.valid || !result.parsed) {
      setErrors(result.errors);
      if (result.errors.name) {
        nameRef.current?.focus();
      } else if (result.errors.weight) {
        weightRef.current?.focus();
      } else if (result.errors.value) {
        valueRef.current?.focus();
      }
      return;
    }

    if (formMode === 'edit' && editingId) {
      onUpdateItem(editingId, { ...result.parsed, color });
    } else {
      onAddItem({ ...result.parsed, color });
    }
    closeForm();
  };

  const atLimit = items.length >= MAX_ITEMS;

  return (
    <section className="lab-panel rounded-lg p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C8FF3E]/25 bg-[#C8FF3E]/10 text-[#C8FF3E]">
            <Package className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#F4F2EC]">
              {t.itemsPanel.title}
            </h2>
            <p className="font-mono-num text-xs text-[#6C7382]">
              {items.length} / {MAX_ITEMS} {t.itemsPanel.countLabel}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={formMode === 'add' ? closeForm : openAddForm}
          disabled={atLimit && formMode !== 'add'}
          className="lab-btn lab-btn-hover inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#C8FF3E]/40 bg-[#C8FF3E]/12 px-3 py-1.5 text-xs font-semibold text-[#C8FF3E] hover:bg-[#C8FF3E]/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {formMode === 'add' ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              {t.itemsPanel.cancel}
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t.itemsPanel.addItem}
            </>
          )}
        </button>
      </div>

      {/* Add / Edit Item Form */}
      <AnimatePresence initial={false}>
        {formMode !== 'closed' && (
          <motion.form
            key="item-form"
            onSubmit={handleSubmit}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: 'scale(0.97) translateY(-6px)' }
            }
            animate={{ opacity: 1, transform: 'scale(1) translateY(0px)' }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, transform: 'scale(0.97) translateY(-4px)' }
            }
            transition={{ duration: 0.2, ease: EASE_OUT }}
            noValidate
            className="mt-3 rounded-md border border-[var(--border-medium)] bg-[#0E1116] p-3"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#F4F2EC]">
                {formMode === 'edit' ? t.itemsPanel.editItem : t.itemsPanel.addItem}
              </span>
              <button
                type="button"
                onClick={closeForm}
                aria-label={t.itemsPanel.cancel}
                className="lab-btn rounded p-1 text-[#6C7382] hover:bg-white/5 hover:text-[#F4F2EC]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="item-name-input"
                  className="mb-1 block text-xs font-medium text-[#A2A8B4]"
                >
                  {t.itemsPanel.nameLabel}
                </label>
                <input
                  ref={nameRef}
                  id="item-name-input"
                  name="itemName"
                  type="text"
                  autoComplete="off"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder={t.itemsPanel.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'item-name-err' : undefined}
                  className="min-h-[38px] w-full rounded-md border border-[var(--border-medium)] bg-[#141820] px-2.5 py-1.5 text-sm text-[#F4F2EC] placeholder:text-[#555C69] focus:border-[#C8FF3E]"
                />
                {errors.name && (
                  <p id="item-name-err" role="alert" className="mt-1 text-xs text-[#FF8C7C]">
                    {t.validation[errors.name as keyof Translations['validation']]}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="item-weight-input"
                    className="mb-1 block text-xs font-medium text-[#A2A8B4]"
                  >
                    {t.itemsPanel.weightLabel}
                  </label>
                  <input
                    ref={weightRef}
                    id="item-weight-input"
                    name="itemWeight"
                    type="number"
                    inputMode="numeric"
                    autoComplete="off"
                    min={1}
                    max={25}
                    step={1}
                    value={weight}
                    onChange={(e) => {
                      setWeight(e.target.value);
                      if (errors.weight) setErrors((prev) => ({ ...prev, weight: undefined }));
                    }}
                    aria-invalid={Boolean(errors.weight)}
                    aria-describedby={errors.weight ? 'item-weight-err' : undefined}
                    className="font-mono-num min-h-[38px] w-full rounded-md border border-[var(--border-medium)] bg-[#141820] px-2.5 py-1.5 text-sm text-[#F4F2EC] focus:border-[#C8FF3E]"
                  />
                  {errors.weight && (
                    <p id="item-weight-err" role="alert" className="mt-1 text-xs text-[#FF8C7C]">
                      {t.validation[errors.weight as keyof Translations['validation']]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="item-value-input"
                    className="mb-1 block text-xs font-medium text-[#A2A8B4]"
                  >
                    {t.itemsPanel.valueLabel}
                  </label>
                  <input
                    ref={valueRef}
                    id="item-value-input"
                    name="itemValue"
                    type="number"
                    inputMode="decimal"
                    autoComplete="off"
                    min={0}
                    max={10000}
                    step="any"
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      if (errors.value) setErrors((prev) => ({ ...prev, value: undefined }));
                    }}
                    aria-invalid={Boolean(errors.value)}
                    aria-describedby={errors.value ? 'item-value-err' : undefined}
                    className="font-mono-num min-h-[38px] w-full rounded-md border border-[var(--border-medium)] bg-[#141820] px-2.5 py-1.5 text-sm text-[#F4F2EC] focus:border-[#C8FF3E]"
                  />
                  {errors.value && (
                    <p id="item-value-err" role="alert" className="mt-1 text-xs text-[#FF8C7C]">
                      {t.validation[errors.value as keyof Translations['validation']]}
                    </p>
                  )}
                </div>
              </div>

              {/* Color Swatches */}
              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#A2A8B4]">
                  {t.itemsPanel.colorLabel}
                </span>
                <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t.itemsPanel.colorLabel}>
                  {ITEM_COLORS.map((swatch) => {
                    const active = color === swatch;
                    return (
                      <button
                        key={swatch}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={`Color ${swatch}`}
                        onClick={() => setColor(swatch)}
                        className={`lab-btn flex h-6 w-6 items-center justify-center rounded border ${
                          active
                            ? 'border-white scale-110'
                            : 'border-white/15 opacity-75 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: swatch }}
                      >
                        {active && <Check className="h-3.5 w-3.5 text-[#0B0D10]" strokeWidth={3} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={closeForm}
                  className="lab-btn rounded-md border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[#A2A8B4] hover:bg-white/5 hover:text-[#F4F2EC]"
                >
                  {t.itemsPanel.cancel}
                </button>
                <button
                  type="submit"
                  className="lab-btn rounded-md bg-[#C8FF3E] px-3.5 py-1.5 text-xs font-semibold text-[#0B0D10] hover:bg-[#d5ff66]"
                >
                  {formMode === 'edit' ? t.itemsPanel.saveChanges : t.itemsPanel.addItem}
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {atLimit && formMode === 'closed' && (
        <p className="mt-2.5 text-xs text-[#F5A623]">{t.itemsPanel.maxItemsReached}</p>
      )}

      {/* Items List */}
      <div className="mt-3 space-y-2">
        {items.length === 0 ? (
          <div className="rounded-md border border-dashed border-[var(--border-medium)] bg-[#0E1116]/70 px-4 py-6 text-center text-xs text-[#8C93A1]">
            {t.itemsPanel.emptyState}
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {items.map((item, idx) => {
              const isEvaluating = activeItemIndex === idx;
              const isSelected = selectedIds.has(item.id);
              const ratio = item.weight > 0 ? (item.value / item.weight).toFixed(1) : '0.0';
              const weightFraction =
                capacity > 0 ? Math.min(1, item.weight / capacity) : 1;

              return (
                <motion.div
                  key={item.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'scale(0.96) translateY(6px)' }
                  }
                  animate={{ opacity: 1, transform: 'scale(1) translateY(0px)' }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transform: 'scale(0.96) translateY(-4px)' }
                  }
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className={`relative overflow-hidden rounded-md border px-3 py-2.5 ${
                    isEvaluating
                      ? 'border-[#C8FF3E]/70 bg-[#C8FF3E]/[0.07]'
                      : showFinalStatuses && isSelected
                        ? 'border-[#C8FF3E]/40 bg-[#141A15]'
                        : showFinalStatuses
                          ? 'border-[var(--border-subtle)] bg-[#0E1116]/80 opacity-75'
                          : 'border-[var(--border-subtle)] bg-[#0E1116]/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-[3px]"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-mono-num text-[11px] text-[#6C7382]">
                        #{idx + 1}
                      </span>
                      <span className="truncate text-sm font-medium text-[#F4F2EC]">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      {isEvaluating && (
                        <span className="rounded bg-[#C8FF3E]/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#C8FF3E]">
                          {t.itemsPanel.statusEvaluating}
                        </span>
                      )}
                      {!isEvaluating && showFinalStatuses && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                            isSelected
                              ? 'bg-[#C8FF3E]/20 text-[#C8FF3E]'
                              : 'bg-white/5 text-[#6C7382]'
                          }`}
                        >
                          {isSelected
                            ? t.itemsPanel.statusSelected
                            : t.itemsPanel.statusRejected}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => openEditForm(item)}
                        aria-label={`${t.itemsPanel.editAria}: ${item.name}`}
                        className="lab-btn flex min-h-[34px] min-w-[34px] items-center justify-center rounded text-[#8C93A1] hover:bg-white/10 hover:text-[#F4F2EC]"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteItem(item.id)}
                        aria-label={`${t.itemsPanel.deleteAria}: ${item.name}`}
                        className="lab-btn flex min-h-[34px] min-w-[34px] items-center justify-center rounded text-[#8C93A1] hover:bg-[#FF6B57]/15 hover:text-[#FF8C7C]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Metrics + Proportional Weight Bar */}
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                    <div className="font-mono-num flex items-center gap-3 text-[#A2A8B4]">
                      <span>
                        <span className="text-[#6C7382]">{t.itemsPanel.weightShort}:</span>{' '}
                        <strong className="text-[#F4F2EC]">{item.weight}</strong>
                      </span>
                      <span>
                        <span className="text-[#6C7382]">{t.itemsPanel.valueShort}:</span>{' '}
                        <strong className="text-[#C8FF3E]">{item.value}</strong>
                      </span>
                    </div>
                    <span className="font-mono-num text-[11px] text-[#6C7382]">
                      {t.itemsPanel.ratioShort} {ratio}
                    </span>
                  </div>

                  {/* Subtle GPU scaleX weight indicator relative to capacity */}
                  <div
                    aria-hidden="true"
                    className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]"
                  >
                    <div
                      className="h-full origin-left rounded-full rtl:origin-right"
                      style={{
                        backgroundColor: item.color,
                        opacity: item.weight > capacity ? 0.35 : 0.85,
                        transform: `scaleX(${weightFraction})`,
                        transition: 'transform 220ms var(--ease-out)',
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
