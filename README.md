# PACKLAB — 0/1 Knapsack Algorithm Visualizer

An interactive educational web application demonstrating the **0/1 Knapsack Problem** solved with **bottom-up Dynamic Programming**. Designed for clear classroom demonstration and hands-on algorithm study, PACKLAB visualizes every recurrence decision, highlights table dependencies in real time, and reconstructs the optimal item pack through top-down backtracking.

---

## Live Demo

- **Repository:** https://github.com/mhmwd-altr/packlab-knapsack-visualizer
- **Live Demo:** *Deployment in progress — URL will be updated immediately upon Vercel verification.*

---

## Screenshots

### Main Laboratory Workspace (Desktop)
![PACKLAB Main Interface](docs/screenshots/desktop-main.png)

### Dynamic Programming Table During Execution
![DP Table Mid-Execution](docs/screenshots/desktop-execution.png)

### Final Optimal Solution & Knapsack Weight Allocation
![Optimal Solution and Backtrack Trace](docs/screenshots/desktop-solution.png)

### Responsive Mobile Interface (English LTR & Arabic RTL)
| English (LTR — 375px) | Arabic (RTL — 375px) |
| --- | --- |
| ![Mobile LTR View](docs/screenshots/mobile-view.png) | ![Mobile Arabic RTL View](docs/screenshots/mobile-rtl.png) |

---

## Problem Statement

Given `n` discrete items—where item `i` has a positive integer weight `wᵢ` and a non-negative value `vᵢ`—and a knapsack with integer weight capacity `W`, select a subset of items to maximize total value:

```text
maximize   Σ (vᵢ · xᵢ)
subject to Σ (wᵢ · xᵢ) ≤ W
           xᵢ ∈ {0, 1}   for all i = 1..n
```

Because each decision variable `xᵢ` is binary (`0` or `1`), items **cannot be split** (unlike Fractional Knapsack) and **cannot be chosen multiple times** (unlike Unbounded Knapsack).

---

## Algorithm Explanation

Greedy heuristics (such as sorting by value-to-weight ratio `vᵢ / wᵢ`) fail on the 0/1 Knapsack Problem whenever a high-ratio item blocks a combination of items that achieves higher total value. Bottom-up Dynamic Programming solves the problem optimally by computing every subproblem `DP[i][w]`—the maximum achievable value using only the first `i` items with sub-capacity `w`:

### Recurrence Relation

- **Base Cases:** `DP[0][w] = 0` for all `w ∈ [0..W]`, and `DP[i][0] = 0` for all `i ∈ [0..n]`
- **If `wᵢ > w` (item is too heavy for current sub-capacity `w`):**
  ```text
  DP[i][w] = DP[i - 1][w]
  ```
- **Otherwise (`wᵢ ≤ w`):**
  ```text
  DP[i][w] = max(DP[i - 1][w], vᵢ + DP[i - 1][w - wᵢ])
  ```

### Optimal Subset Reconstruction (Backtracking)

Starting at `DP[n][W]` and stepping backward from `i = n` down to `1`:
- If `DP[i][w] ≠ DP[i - 1][w]`, item `i` was included in the optimal solution; record it and reduce remaining capacity `w ← w - wᵢ`.
- Otherwise, item `i` was excluded; move straight up to row `i - 1`.

---

## Complexity Analysis

| Metric | Complexity | Explanation |
| --- | --- | --- |
| **Time Complexity** | `O(n × W)` | Evaluates `(n × W)` DP table entries in `O(1)` time each, followed by an `O(n)` backtracking pass. |
| **Space Complexity** | `O(n × W)` | Stores the full `(n + 1) × (W + 1)` DP matrix so optimal items can be reconstructed and every intermediate state can be inspected. |

---

## Features

- **Interactive DP Matrix (`DP[i][w]`)**: Row/column crosshair illumination, color-coded **Exclude** (`DP[i-1][w]`) and **Include** (`vᵢ + DP[i-1][w - wᵢ]`) source cell indicators, optimal backtracking trail, and click-to-inspect on any computed cell.
- **Live Operation Inspector**: Displays the active cell formula, side-by-side Exclude vs. Include comparisons, decision verdict (`Take`, `Skip`, `Too Heavy`, `Base Case`, `Included in Pack`), and plain-language explanation.
- **Full Execution Controls**: Start, Pause, Resume, Previous Step, Next Step, Auto Run, Final Result jump, Reset, scrubbable timeline, speed presets (`0.5×`, `1×`, `2×`, `4×`), and keyboard shortcuts (`Space`, `←` / `→`, `R`).
- **Item & Capacity Management**: Add, edit, and delete items with custom color swatches, value/weight density badges, inline validation, adjustable capacity (`0–20`), and curated datasets (**Expedition Pack**, **Benchmark A–D → 110**, and **Greedy Trap**).
- **Optimal Packing Visualization**: KPI summary (`Maximum Value`, `Total Weight`, `Remaining Capacity`, `Capacity Used`), proportional segmented knapsack weight allocation bar, and Selected vs. Rejected item breakdown.
- **Educational Guide & Live-Synced Pseudocode**: Concise theory cards paired with bottom-up DP pseudocode whose highlighted lines track the active algorithm step.
- **Responsive & Bilingual (English LTR / Arabic RTL)**: Tested across `320px` to `1920px` viewports with zero page-level horizontal overflow and full `dir="ltr"` / `dir="rtl"` mirroring.

---

## Technology Stack

- **React 19** & **TypeScript 5** (strict mode)
- **Vite 6** (build tool & dev server)
- **Tailwind CSS 4** (responsive styling & logical RTL/LTR utilities)
- **Motion for React** (compositor-friendly `transform`/`opacity` animations with `prefers-reduced-motion` support)
- **Lucide React** (vector icons)
- **Vitest 3** (unit testing)

---

## Installation & Local Development

### Prerequisites

- **Node.js** 18+ (verified on Node.js v24 LTS) and **npm**

### Clone & Install

```bash
git clone https://github.com/mhmwd-altr/packlab-knapsack-visualizer.git
cd packlab-knapsack-visualizer
npm install
```

### Run Locally

```bash
# Start development server at http://localhost:5173
npm run dev
```

### Type Check & Production Build

```bash
# Run TypeScript compiler checks
npm run typecheck

# Build optimized production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Testing

The pure TypeScript algorithm engine (`src/algorithm/knapsack.ts`) and input validators (`src/algorithm/validation.ts`) are tested independently of the React UI using Vitest:

```bash
npm test
```

Test coverage includes empty item lists, zero capacity, single items, items heavier than capacity, all items fitting, multiple optimal solutions, greedy-trap counterexamples, step-by-step trace consistency, input validation rules, and the classic benchmark (`A: 4/40, B: 3/50, C: 2/30, D: 5/60`, `W = 8` → optimal value `110`, items `B` and `D`, weight `8/8`).

---

## Project Structure

```text
packlab-knapsack-visualizer/
├── docs/
│   └── screenshots/          # Captured desktop, execution, solution & mobile screenshots
├── src/
│   ├── algorithm/
│   │   ├── types.ts          # Core DP, step, and item TypeScript interfaces
│   │   ├── knapsack.ts       # Pure 0/1 Knapsack DP solver & step trace generator
│   │   ├── validation.ts     # Pure item & capacity input validators
│   │   ├── presets.ts        # Curated presets & color palette
│   │   └── knapsack.test.ts  # Vitest unit test suite (12 cases)
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── CapacityControl.tsx
│   │   ├── ItemsManager.tsx
│   │   ├── AlgorithmControls.tsx
│   │   ├── OperationInspector.tsx
│   │   ├── DpTable.tsx
│   │   ├── OptimalSolution.tsx
│   │   └── AlgorithmGuide.tsx
│   ├── i18n/
│   │   └── translations.ts   # English (LTR) & Arabic (RTL) localization dictionaries
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Author

Built and published by [@mhmwd-altr](https://github.com/mhmwd-altr).
