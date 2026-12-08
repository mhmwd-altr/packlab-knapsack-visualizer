import type {
  CellCoord,
  KnapsackItem,
  KnapsackResult,
  KnapsackStep,
} from './types';

/**
 * Pure 0/1 Knapsack Dynamic Programming solver.
 *
 * Uses the canonical bottom-up recurrence:
 *   - Base cases: DP[0][w] = 0 and DP[i][0] = 0
 *   - If weight[i] > w:
 *       DP[i][w] = DP[i - 1][w]
 *   - Else:
 *       DP[i][w] = max(DP[i - 1][w], value[i] + DP[i - 1][w - weight[i]])
 *
 * Produces both the final optimal solution and the exact sequence of
 * computation + backtracking steps from the same DP table so visualization
 * and computed totals can never diverge.
 */
export function solveKnapsack(
  items: readonly KnapsackItem[],
  capacity: number,
): KnapsackResult {
  const safeCapacity = Math.max(0, Math.floor(capacity));
  const safeItems: KnapsackItem[] = items.map((item) => ({
    ...item,
    weight: Math.max(1, Math.floor(item.weight)),
    value: Math.max(0, Number(item.value)),
  }));

  const n = safeItems.length;
  const W = safeCapacity;

  const dpTable: number[][] = Array.from({ length: n + 1 }, () =>
    Array<number>(W + 1).fill(0),
  );
  const decisionTable: ('init' | 'cannot_fit' | 'take' | 'skip' | 'tie_skip')[][] =
    Array.from({ length: n + 1 }, () =>
      Array<'init' | 'cannot_fit' | 'take' | 'skip' | 'tie_skip'>(W + 1).fill('init'),
    );

  const steps: KnapsackStep[] = [];

  // Step 0: Base case initialization (row 0 and column 0 = 0)
  steps.push({
    index: 0,
    phase: 'init',
    row: 0,
    col: 0,
    itemIndex: null,
    excludeCoord: null,
    includeCoord: null,
    excludeValue: 0,
    includeValue: null,
    chosenValue: 0,
    decision: 'init',
    computedFrontier: { row: 0, col: W },
    backtrackSoFar: [],
    selectedIdsSoFar: [],
  });

  // Phase 1: Fill DP table row-by-row for i = 1..n, w = 1..W
  for (let i = 1; i <= n; i++) {
    const item = safeItems[i - 1];
    for (let w = 1; w <= W; w++) {
      const excludeVal = dpTable[i - 1][w];
      const excludeCoord: CellCoord = { row: i - 1, col: w };

      if (item.weight > w) {
        dpTable[i][w] = excludeVal;
        decisionTable[i][w] = 'cannot_fit';

        steps.push({
          index: steps.length,
          phase: 'compute',
          row: i,
          col: w,
          itemIndex: i - 1,
          excludeCoord,
          includeCoord: null,
          excludeValue: excludeVal,
          includeValue: null,
          chosenValue: excludeVal,
          decision: 'cannot_fit',
          computedFrontier: { row: i, col: w },
          backtrackSoFar: [],
          selectedIdsSoFar: [],
        });
      } else {
        const includeCoord: CellCoord = { row: i - 1, col: w - item.weight };
        const includeVal = item.value + dpTable[i - 1][w - item.weight];

        let decision: 'take' | 'skip' | 'tie_skip';
        let chosenValue: number;

        if (includeVal > excludeVal) {
          decision = 'take';
          chosenValue = includeVal;
        } else if (includeVal === excludeVal) {
          decision = 'tie_skip';
          chosenValue = excludeVal;
        } else {
          decision = 'skip';
          chosenValue = excludeVal;
        }

        dpTable[i][w] = chosenValue;
        decisionTable[i][w] = decision;

        steps.push({
          index: steps.length,
          phase: 'compute',
          row: i,
          col: w,
          itemIndex: i - 1,
          excludeCoord,
          includeCoord,
          excludeValue: excludeVal,
          includeValue: includeVal,
          chosenValue,
          decision,
          computedFrontier: { row: i, col: w },
          backtrackSoFar: [],
          selectedIdsSoFar: [],
        });
      }
    }
  }

  // Phase 2: Backtrack from DP[n][W] to reconstruct the optimal item subset
  const selectedReversed: KnapsackItem[] = [];
  const selectedIdSet = new Set<string>();
  const backtrackCoords: CellCoord[] = [{ row: n, col: W }];

  let currW = W;
  for (let i = n; i >= 1; i--) {
    const item = safeItems[i - 1];
    const tookItem = decisionTable[i][currW] === 'take';

    if (tookItem) {
      const prevW = currW - item.weight;
      selectedReversed.push(item);
      selectedIdSet.add(item.id);

      const nextCoord: CellCoord = { row: i - 1, col: prevW };
      const pathSnapshot = [...backtrackCoords];
      backtrackCoords.push(nextCoord);

      steps.push({
        index: steps.length,
        phase: 'backtrack',
        row: i,
        col: currW,
        itemIndex: i - 1,
        excludeCoord: { row: i - 1, col: currW },
        includeCoord: nextCoord,
        excludeValue: dpTable[i - 1][currW],
        includeValue: item.value + dpTable[i - 1][prevW],
        chosenValue: dpTable[i][currW],
        decision: 'backtrack_take',
        computedFrontier: null,
        backtrackSoFar: pathSnapshot,
        selectedIdsSoFar: Array.from(selectedIdSet),
      });

      currW = prevW;
    } else {
      const nextCoord: CellCoord = { row: i - 1, col: currW };
      const pathSnapshot = [...backtrackCoords];
      backtrackCoords.push(nextCoord);

      steps.push({
        index: steps.length,
        phase: 'backtrack',
        row: i,
        col: currW,
        itemIndex: i - 1,
        excludeCoord: nextCoord,
        includeCoord:
          item.weight <= currW
            ? { row: i - 1, col: currW - item.weight }
            : null,
        excludeValue: dpTable[i - 1][currW],
        includeValue:
          item.weight <= currW
            ? item.value + dpTable[i - 1][currW - item.weight]
            : null,
        chosenValue: dpTable[i][currW],
        decision: 'backtrack_skip',
        computedFrontier: null,
        backtrackSoFar: pathSnapshot,
        selectedIdsSoFar: Array.from(selectedIdSet),
      });
    }
  }

  const selectedItems = selectedReversed.reverse();
  const rejectedItems = safeItems.filter((item) => !selectedIdSet.has(item.id));
  const selectedIds = selectedItems.map((item) => item.id);
  const totalWeight = selectedItems.reduce((sum, item) => sum + item.weight, 0);
  const maxValue = dpTable[n][W];
  const remainingCapacity = W - totalWeight;

  // Final step: Complete summary state
  steps.push({
    index: steps.length,
    phase: 'complete',
    row: n,
    col: W,
    itemIndex: null,
    excludeCoord: null,
    includeCoord: null,
    excludeValue: maxValue,
    includeValue: null,
    chosenValue: maxValue,
    decision: 'complete',
    computedFrontier: null,
    backtrackSoFar: [...backtrackCoords],
    selectedIdsSoFar: [...selectedIds],
  });

  return {
    items: safeItems,
    capacity: W,
    dpTable,
    decisionTable,
    maxValue,
    selectedItems,
    rejectedItems,
    selectedIds,
    totalWeight,
    remainingCapacity,
    backtrackCoords,
    steps,
  };
}

/**
 * Helper to determine if cell (row, col) has been computed at a given step.
 * Base row (row === 0) and base column (col === 0) are computed from step 0 onward.
 */
export function isCellComputedAtStep(
  row: number,
  col: number,
  step: KnapsackStep,
): boolean {
  if (row === 0 || col === 0) return true;
  if (step.computedFrontier === null) return true;
  if (row < step.computedFrontier.row) return true;
  if (row === step.computedFrontier.row && col <= step.computedFrontier.col) {
    return true;
  }
  return false;
}
