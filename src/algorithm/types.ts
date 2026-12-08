export interface KnapsackItem {
  id: string;
  name: string;
  weight: number;
  value: number;
  color: string;
}

export interface CellCoord {
  row: number;
  col: number;
}

export type StepPhase = 'init' | 'compute' | 'backtrack' | 'complete';

export type CellDecision =
  | 'init'
  | 'cannot_fit'
  | 'take'
  | 'skip'
  | 'tie_skip'
  | 'backtrack_take'
  | 'backtrack_skip'
  | 'complete';

export interface KnapsackStep {
  index: number;
  phase: StepPhase;
  row: number;
  col: number;
  itemIndex: number | null;
  excludeCoord: CellCoord | null;
  includeCoord: CellCoord | null;
  excludeValue: number;
  includeValue: number | null;
  chosenValue: number;
  decision: CellDecision;
  /** Row-major frontier of computed cells during compute phase. Null means full table is computed. */
  computedFrontier: CellCoord | null;
  /** Coordinates highlighted so far in the backtrack path up to this step. */
  backtrackSoFar: CellCoord[];
  /** Item IDs confirmed as selected so far during backtrack/complete. */
  selectedIdsSoFar: string[];
}

export interface KnapsackResult {
  items: KnapsackItem[];
  capacity: number;
  dpTable: number[][];
  decisionTable: ('init' | 'cannot_fit' | 'take' | 'skip' | 'tie_skip')[][];
  maxValue: number;
  selectedItems: KnapsackItem[];
  rejectedItems: KnapsackItem[];
  selectedIds: string[];
  totalWeight: number;
  remainingCapacity: number;
  backtrackCoords: CellCoord[];
  steps: KnapsackStep[];
}

export interface ValidationErrors {
  name?: string;
  weight?: string;
  value?: string;
}
