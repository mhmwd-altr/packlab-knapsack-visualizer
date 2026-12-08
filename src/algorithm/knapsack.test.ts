import { describe, expect, it } from 'vitest';
import { isCellComputedAtStep, solveKnapsack } from './knapsack';
import { validateCapacityInput, validateItemInput } from './validation';
import type { KnapsackItem } from './types';

function makeItem(id: string, name: string, weight: number, value: number): KnapsackItem {
  return { id, name, weight, value, color: '#C8FF3E' };
}

describe('solveKnapsack (0/1 Knapsack DP)', () => {
  it('1. handles an empty item list', () => {
    const result = solveKnapsack([], 8);
    expect(result.maxValue).toBe(0);
    expect(result.selectedItems).toEqual([]);
    expect(result.rejectedItems).toEqual([]);
    expect(result.totalWeight).toBe(0);
    expect(result.remainingCapacity).toBe(8);
    expect(result.dpTable).toEqual([[0, 0, 0, 0, 0, 0, 0, 0, 0]]);
    expect(result.steps.at(-1)?.phase).toBe('complete');
    expect(result.steps.at(-1)?.chosenValue).toBe(0);
  });

  it('2. handles zero capacity', () => {
    const items = [makeItem('1', 'Laptop', 3, 50), makeItem('2', 'Water', 1, 15)];
    const result = solveKnapsack(items, 0);
    expect(result.maxValue).toBe(0);
    expect(result.selectedItems).toEqual([]);
    expect(result.rejectedItems).toHaveLength(2);
    expect(result.totalWeight).toBe(0);
    expect(result.remainingCapacity).toBe(0);
    expect(result.dpTable).toEqual([[0], [0], [0]]);
  });

  it('3. handles a single item that fits', () => {
    const items = [makeItem('1', 'Camera', 5, 60)];
    const result = solveKnapsack(items, 5);
    expect(result.maxValue).toBe(60);
    expect(result.selectedIds).toEqual(['1']);
    expect(result.totalWeight).toBe(5);
    expect(result.remainingCapacity).toBe(0);
  });

  it('4. excludes an item heavier than capacity', () => {
    const items = [makeItem('1', 'Generator', 9, 200)];
    const result = solveKnapsack(items, 6);
    expect(result.maxValue).toBe(0);
    expect(result.selectedItems).toEqual([]);
    expect(result.rejectedItems).toHaveLength(1);
    expect(result.totalWeight).toBe(0);
    expect(result.remainingCapacity).toBe(6);
  });

  it('5. solves the known benchmark case (A:4/40, B:3/50, C:2/30, D:5/60, W=8 -> 110)', () => {
    const items = [
      makeItem('a', 'A', 4, 40),
      makeItem('b', 'B', 3, 50),
      makeItem('c', 'C', 2, 30),
      makeItem('d', 'D', 5, 60),
    ];
    const result = solveKnapsack(items, 8);
    expect(result.maxValue).toBe(110);
    expect(result.selectedItems.map((i) => i.name)).toEqual(['B', 'D']);
    expect(result.totalWeight).toBe(8);
    expect(result.remainingCapacity).toBe(0);
    expect(result.totalWeight).toBeLessThanOrEqual(8);
    expect(
      result.selectedItems.reduce((sum, item) => sum + item.value, 0),
    ).toBe(result.maxValue);
  });

  it('6. selects all items when total weight fits within capacity', () => {
    const items = [
      makeItem('1', 'Food', 2, 30),
      makeItem('2', 'Water', 1, 15),
      makeItem('3', 'Laptop', 3, 50),
    ];
    const result = solveKnapsack(items, 10);
    expect(result.maxValue).toBe(95);
    expect(result.selectedIds).toEqual(['1', '2', '3']);
    expect(result.rejectedItems).toEqual([]);
    expect(result.totalWeight).toBe(6);
    expect(result.remainingCapacity).toBe(4);
  });

  it('7. handles multiple optimal solutions deterministically and validly', () => {
    // Both {A, B} (w=4, v=40) and {C} (w=4, v=40) yield optimal value 40
    const items = [
      makeItem('a', 'A', 2, 20),
      makeItem('b', 'B', 2, 20),
      makeItem('c', 'C', 4, 40),
    ];
    const result = solveKnapsack(items, 4);
    expect(result.maxValue).toBe(40);
    expect(result.totalWeight).toBeLessThanOrEqual(4);
    expect(
      result.selectedItems.reduce((sum, i) => sum + i.value, 0),
    ).toBe(40);
    expect(result.remainingCapacity).toBe(4 - result.totalWeight);
  });

  it('8. excludes an earlier high-ratio item when a later pair yields higher total value', () => {
    // Greedy by value/weight picks Prism (w=4, v=28, ratio 7.0) + Cable (w=2, v=10) -> wait 38 vs Battery+Sensor 36.
    // Use Prism(w=4, v=26, ratio 6.5) vs Battery(3, 18, ratio 6.0) + Sensor(3, 18, ratio 6.0) = 36!
    const items = [
      makeItem('prism', 'Prism', 4, 26),
      makeItem('battery', 'Battery', 3, 18),
      makeItem('sensor', 'Sensor', 3, 18),
    ];
    const result = solveKnapsack(items, 6);
    expect(result.maxValue).toBe(36);
    expect(result.selectedIds).toEqual(['battery', 'sensor']);
    expect(result.rejectedItems.map((i) => i.id)).toEqual(['prism']);
    expect(result.totalWeight).toBe(6);
    expect(result.remainingCapacity).toBe(0);
  });

  it('9. guarantees step-by-step trace matches final DP table and reconstructed selection', () => {
    const items = [
      makeItem('tent', 'Tent', 4, 40),
      makeItem('laptop', 'Laptop', 3, 50),
      makeItem('food', 'Food', 2, 30),
      makeItem('camera', 'Camera', 5, 60),
      makeItem('water', 'Water', 1, 15),
    ];
    const result = solveKnapsack(items, 8);

    // Every compute step matches dpTable[row][col]
    const computeSteps = result.steps.filter((s) => s.phase === 'compute');
    expect(computeSteps).toHaveLength(items.length * 8);
    for (const step of computeSteps) {
      expect(step.chosenValue).toBe(result.dpTable[step.row][step.col]);
      expect(isCellComputedAtStep(step.row, step.col, step)).toBe(true);
    }

    // Final step carries the exact selectedIds and maxValue
    const finalStep = result.steps.at(-1)!;
    expect(finalStep.phase).toBe('complete');
    expect(finalStep.chosenValue).toBe(result.maxValue);
    expect(finalStep.selectedIdsSoFar).toEqual(result.selectedIds);
    expect(result.maxValue).toBe(110);
    expect(result.selectedIds).toEqual(['laptop', 'camera']);
  });
});

describe('input validation', () => {
  const existing = [makeItem('1', 'Tent', 4, 40)];

  it('rejects empty name, duplicate name, non-positive/float weight, and negative value', () => {
    expect(validateItemInput({ name: '   ', weight: 2, value: 10 }, existing).errors.name).toBe('nameRequired');
    expect(validateItemInput({ name: 'tent', weight: 2, value: 10 }, existing).errors.name).toBe('nameDuplicate');
    expect(validateItemInput({ name: 'Bag', weight: 0, value: 10 }, existing).errors.weight).toBe('weightInvalid');
    expect(validateItemInput({ name: 'Bag', weight: 2.5, value: 10 }, existing).errors.weight).toBe('weightInvalid');
    expect(validateItemInput({ name: 'Bag', weight: 2, value: -5 }, existing).errors.value).toBe('valueInvalid');
  });

  it('allows keeping same name when editing the same item', () => {
    const res = validateItemInput({ name: 'Tent', weight: 5, value: 45 }, existing, '1');
    expect(res.valid).toBe(true);
    expect(res.parsed).toEqual({ name: 'Tent', weight: 5, value: 45 });
  });

  it('validates capacity bounds and rejects negatives or floats', () => {
    expect(validateCapacityInput(0).valid).toBe(true);
    expect(validateCapacityInput(8).parsed).toBe(8);
    expect(validateCapacityInput(-1).valid).toBe(false);
    expect(validateCapacityInput(4.2).valid).toBe(false);
    expect(validateCapacityInput(99).valid).toBe(false);
  });
});
