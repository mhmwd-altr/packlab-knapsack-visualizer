import type { KnapsackItem, ValidationErrors } from './types';

export const MAX_ITEMS = 10;
export const MAX_CAPACITY = 20;
export const MAX_WEIGHT = 25;
export const MAX_VALUE = 10000;
export const MAX_NAME_LENGTH = 24;

export interface RawItemInput {
  name: string;
  weight: string | number;
  value: string | number;
}

export function validateItemInput(
  input: RawItemInput,
  existingItems: readonly KnapsackItem[],
  editingId?: string,
): { valid: boolean; errors: ValidationErrors; parsed?: { name: string; weight: number; value: number } } {
  const errors: ValidationErrors = {};

  const trimmedName = input.name.trim();
  if (!trimmedName) {
    errors.name = 'nameRequired';
  } else if (trimmedName.length > MAX_NAME_LENGTH) {
    errors.name = 'nameTooLong';
  } else {
    const duplicate = existingItems.some(
      (item) =>
        item.id !== editingId &&
        item.name.trim().toLowerCase() === trimmedName.toLowerCase(),
    );
    if (duplicate) {
      errors.name = 'nameDuplicate';
    }
  }

  const weightStr = String(input.weight).trim();
  const weightNum = Number(weightStr);
  if (
    weightStr === '' ||
    !Number.isFinite(weightNum) ||
    !Number.isInteger(weightNum) ||
    weightNum < 1
  ) {
    errors.weight = 'weightInvalid';
  } else if (weightNum > MAX_WEIGHT) {
    errors.weight = 'weightTooHigh';
  }

  const valueStr = String(input.value).trim();
  const valueNum = Number(valueStr);
  if (valueStr === '' || !Number.isFinite(valueNum) || valueNum < 0) {
    errors.value = 'valueInvalid';
  } else if (valueNum > MAX_VALUE) {
    errors.value = 'valueTooHigh';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    parsed: {
      name: trimmedName,
      weight: weightNum,
      value: Math.round(valueNum * 100) / 100,
    },
  };
}

export function validateCapacityInput(raw: string | number): {
  valid: boolean;
  error?: string;
  parsed?: number;
} {
  const str = String(raw).trim();
  const num = Number(str);
  if (str === '' || !Number.isFinite(num) || !Number.isInteger(num) || num < 0) {
    return { valid: false, error: 'capacityInvalid' };
  }
  if (num > MAX_CAPACITY) {
    return { valid: false, error: 'capacityTooHigh' };
  }
  return { valid: true, parsed: num };
}
