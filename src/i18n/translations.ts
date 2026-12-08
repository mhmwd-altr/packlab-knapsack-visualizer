export type Language = 'en' | 'ar';

export interface Translations {
  dir: 'ltr' | 'rtl';
  brand: {
    name: string;
    tagline: string;
    badge: string;
  };
  nav: {
    skipToMain: string;
    workspace: string;
    solution: string;
    guide: string;
    languageToggle: string;
    languageLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    statItems: string;
    statCapacity: string;
    statSubproblems: string;
    statComplexity: string;
  };
  presets: {
    label: string;
    expedition: string;
    benchmark: string;
    greedyTrap: string;
  };
  capacityPanel: {
    title: string;
    subtitle: string;
    label: string;
    unit: string;
    maxHint: string;
  };
  itemsPanel: {
    title: string;
    countLabel: string;
    addItem: string;
    editItem: string;
    saveChanges: string;
    cancel: string;
    nameLabel: string;
    namePlaceholder: string;
    weightLabel: string;
    valueLabel: string;
    colorLabel: string;
    weightShort: string;
    valueShort: string;
    ratioShort: string;
    emptyState: string;
    maxItemsReached: string;
    statusSelected: string;
    statusRejected: string;
    statusEvaluating: string;
    editAria: string;
    deleteAria: string;
  };
  validation: {
    nameRequired: string;
    nameTooLong: string;
    nameDuplicate: string;
    weightInvalid: string;
    weightTooHigh: string;
    valueInvalid: string;
    valueTooHigh: string;
    capacityInvalid: string;
    capacityTooHigh: string;
  };
  controls: {
    start: string;
    pause: string;
    resume: string;
    prevStep: string;
    nextStep: string;
    runAuto: string;
    reset: string;
    jumpToEnd: string;
    speedLabel: string;
    stepCounter: string;
    keyboardHint: string;
    phaseInit: string;
    phaseCompute: string;
    phaseBacktrack: string;
    phaseComplete: string;
  };
  inspector: {
    title: string;
    cellLabel: string;
    itemLabel: string;
    subCapacityLabel: string;
    excludeBranch: string;
    includeBranch: string;
    cannotFitTag: string;
    decisionInit: string;
    decisionTake: string;
    decisionSkip: string;
    decisionTieSkip: string;
    decisionCannotFit: string;
    decisionBacktrackTake: string;
    decisionBacktrackSkip: string;
    decisionComplete: string;
    explainInit: string;
    explainCannotFit: (itemName: string, wItem: number, cap: number, prevVal: number) => string;
    explainTake: (itemName: string, val: number, prevRem: number, incVal: number, excVal: number) => string;
    explainSkip: (itemName: string, incVal: number, excVal: number) => string;
    explainTieSkip: (itemName: string, val: number) => string;
    explainBacktrackTake: (itemName: string, row: number, col: number, nextCol: number) => string;
    explainBacktrackSkip: (itemName: string, row: number, col: number) => string;
    explainComplete: (maxVal: number, count: number, totalW: number, cap: number) => string;
  };
  dpTable: {
    title: string;
    subtitle: string;
    rowHeaderItem: string;
    baseRowLabel: string;
    capacityHeader: string;
    clickToInspect: string;
    legendActive: string;
    legendExclude: string;
    legendInclude: string;
    legendBacktrack: string;
    legendUncomputed: string;
    emptyTableHint: string;
  };
  solution: {
    title: string;
    subtitle: string;
    inProgressBanner: string;
    revealNow: string;
    optimalValue: string;
    totalWeight: string;
    remainingCapacity: string;
    utilization: string;
    packVisualizerTitle: string;
    emptySpaceLabel: string;
    zeroCapacityNotice: string;
    selectedTitle: string;
    rejectedTitle: string;
    noneSelected: string;
    noneRejected: string;
    weightUnit: string;
    valuePrefix: string;
  };
  guide: {
    title: string;
    subtitle: string;
    whatTitle: string;
    whatBody: string;
    zeroOneTitle: string;
    zeroOneBody: string;
    dpTitle: string;
    dpBody: string;
    takeSkipTitle: string;
    takeSkipBody: string;
    complexityTitle: string;
    timeLabel: string;
    timeDesc: string;
    spaceLabel: string;
    spaceDesc: string;
    recurrenceTitle: string;
    pseudocodeTitle: string;
    pseudocodeActiveLine: string;
  };
  footer: {
    note: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    dir: 'ltr',
    brand: {
      name: 'PACKLAB',
      tagline: '0/1 Knapsack Dynamic Programming Lab',
      badge: 'DP ENGINE',
    },
    nav: {
      skipToMain: 'Skip to main content',
      workspace: 'Lab Matrix',
      solution: 'Optimal Pack',
      guide: 'Algorithm Guide',
      languageToggle: 'عربي',
      languageLabel: 'Switch to Arabic (RTL)',
    },
    hero: {
      title: '0/1 Knapsack Algorithm Visualizer',
      subtitle:
        'Explore bottom-up Dynamic Programming cell by cell. Inspect each Take vs. Skip recurrence decision and trace optimal item reconstruction in real time.',
      statItems: 'Items (n)',
      statCapacity: 'Capacity (W)',
      statSubproblems: 'DP States',
      statComplexity: 'Time / Space',
    },
    presets: {
      label: 'Dataset',
      expedition: 'Expedition Pack',
      benchmark: 'Benchmark (A–D → 110)',
      greedyTrap: 'Greedy Trap',
    },
    capacityPanel: {
      title: 'Knapsack Capacity',
      subtitle: 'Maximum integer weight limit W',
      label: 'Capacity (W)',
      unit: 'wt',
      maxHint: 'Range: 0 – 20',
    },
    itemsPanel: {
      title: 'Item Inventory',
      countLabel: 'items',
      addItem: 'Add Item',
      editItem: 'Edit Item',
      saveChanges: 'Save',
      cancel: 'Cancel',
      nameLabel: 'Item Name',
      namePlaceholder: 'e.g. Compass…',
      weightLabel: 'Weight',
      valueLabel: 'Value',
      colorLabel: 'Color Tag',
      weightShort: 'W',
      valueShort: 'V',
      ratioShort: 'V/W',
      emptyState: 'No items in the inventory. Add an item or load a preset to run Dynamic Programming.',
      maxItemsReached: 'Maximum 10 items reached to keep the DP matrix readable.',
      statusSelected: 'Selected',
      statusRejected: 'Excluded',
      statusEvaluating: 'Active',
      editAria: 'Edit item',
      deleteAria: 'Delete item',
    },
    validation: {
      nameRequired: 'Item name cannot be empty.',
      nameTooLong: 'Keep item name under 24 characters.',
      nameDuplicate: 'An item with this name already exists.',
      weightInvalid: 'Weight must be a positive integer (≥ 1).',
      weightTooHigh: 'Weight must be 25 or less.',
      valueInvalid: 'Value must be a non-negative number (≥ 0).',
      valueTooHigh: 'Value must be 10,000 or less.',
      capacityInvalid: 'Capacity must be a non-negative integer (≥ 0).',
      capacityTooHigh: 'Capacity must be 20 or less for readable matrix display.',
    },
    controls: {
      start: 'Start',
      pause: 'Pause',
      resume: 'Resume',
      prevStep: 'Previous',
      nextStep: 'Next Step',
      runAuto: 'Auto Run',
      reset: 'Reset',
      jumpToEnd: 'Final Result',
      speedLabel: 'Speed',
      stepCounter: 'Step',
      keyboardHint: 'Space: Play/Pause · ←/→: Step · R: Reset',
      phaseInit: 'Initialize Base Cases',
      phaseCompute: 'Computing DP Table',
      phaseBacktrack: 'Backtracking Optimal Path',
      phaseComplete: 'Optimal Solution Ready',
    },
    inspector: {
      title: 'Operation Inspector',
      cellLabel: 'Target Cell',
      itemLabel: 'Current Item',
      subCapacityLabel: 'Sub-capacity',
      excludeBranch: 'Exclude Item',
      includeBranch: 'Include Item',
      cannotFitTag: 'Exceeds Capacity',
      decisionInit: 'Base Case = 0',
      decisionTake: 'Take Item',
      decisionSkip: 'Skip Item',
      decisionTieSkip: 'Tie → Skip',
      decisionCannotFit: 'Too Heavy → Skip',
      decisionBacktrackTake: 'Included in Pack',
      decisionBacktrackSkip: 'Not Included',
      decisionComplete: 'Optimal Found',
      explainInit:
        'Initialize Row 0 (0 items) and Column 0 (capacity 0) to 0. With no items or zero capacity, the optimal value is always 0.',
      explainCannotFit: (itemName, wItem, cap, prevVal) =>
        `${itemName} weighs ${wItem}, which exceeds current sub-capacity ${cap}. Copy the previous row value DP[i-1][w] = ${prevVal}.`,
      explainTake: (itemName, val, prevRem, incVal, excVal) =>
        `Including ${itemName} yields ${val} + ${prevRem} = ${incVal}, which beats excluding (${excVal}). Store ${incVal}.`,
      explainSkip: (itemName, incVal, excVal) =>
        `Excluding ${itemName} keeps ${excVal}, which beats including (${incVal}). Carry forward ${excVal}.`,
      explainTieSkip: (itemName, val) =>
        `Including and excluding ${itemName} both yield ${val}. Keep the previous solution (${val}) to avoid unnecessary weight.`,
      explainBacktrackTake: (itemName, row, col, nextCol) =>
        `DP[${row}][${col}] > DP[${row - 1}][${col}], proving ${itemName} was taken. Select it and jump to remaining capacity w = ${nextCol}.`,
      explainBacktrackSkip: (itemName, row, col) =>
        `DP[${row}][${col}] equals DP[${row - 1}][${col}], so ${itemName} was not needed. Move straight up to row ${row - 1}.`,
      explainComplete: (maxVal, count, totalW, cap) =>
        `Dynamic Programming complete. Optimal Value is ${maxVal} using ${count} item(s) with total weight ${totalW} / ${cap}.`,
    },
    dpTable: {
      title: 'Dynamic Programming Table — DP[i][w]',
      subtitle: 'Rows = items considered (0..n), Columns = sub-capacities (0..W). Click any computed cell to inspect its step.',
      rowHeaderItem: 'Item i',
      baseRowLabel: '0 · Empty',
      capacityHeader: 'w',
      clickToInspect: 'Inspect step',
      legendActive: 'Current Cell',
      legendExclude: 'Exclude DP[i-1][w]',
      legendInclude: 'Include DP[i-1][w-wᵢ]',
      legendBacktrack: 'Optimal Trace',
      legendUncomputed: 'Pending',
      emptyTableHint: 'Add at least one item and capacity ≥ 1 to watch cells compute.',
    },
    solution: {
      title: 'Optimal Solution & Knapsack Packing',
      subtitle: 'Reconstructed directly from the completed DP table via top-down backtracking.',
      inProgressBanner: 'Algorithm playback is still in progress. Previewing current progress or jump straight to the optimal solution.',
      revealNow: 'Jump to Optimal Result',
      optimalValue: 'Maximum Value',
      totalWeight: 'Total Weight',
      remainingCapacity: 'Remaining Capacity',
      utilization: 'Capacity Used',
      packVisualizerTitle: 'Knapsack Weight Allocation',
      emptySpaceLabel: 'Unused',
      zeroCapacityNotice: 'Knapsack capacity is 0 — no items can be packed.',
      selectedTitle: 'Selected Items',
      rejectedTitle: 'Rejected Items',
      noneSelected: 'No items selected for this configuration.',
      noneRejected: 'All available items fit inside the optimal knapsack!',
      weightUnit: 'wt',
      valuePrefix: 'val',
    },
    guide: {
      title: 'How 0/1 Knapsack Dynamic Programming Works',
      subtitle: 'Core theory, recurrence relation, complexity analysis, and live-synced pseudocode.',
      whatTitle: 'The 0/1 Knapsack Problem',
      whatBody:
        'Given n items—each with a positive integer weight wᵢ and value vᵢ—and a knapsack capacity W, choose a subset of items that maximizes total value without exceeding W.',
      zeroOneTitle: 'Why “0/1”? No Splitting, No Duplicates',
      zeroOneBody:
        'Every item is atomic: you either exclude it (0) or include it whole (1). You cannot take a fraction of an item (unlike Fractional Knapsack), and you cannot pack multiple copies of the same item (unlike Unbounded Knapsack).',
      dpTitle: 'Why Dynamic Programming?',
      dpBody:
        'A greedy strategy (picking highest value/weight ratio first) fails when an earlier item blocks a higher-value combination. DP solves every smaller subproblem DP[i][w] once and reuses it via optimal substructure.',
      takeSkipTitle: 'Take vs. Skip Decision',
      takeSkipBody:
        'For each item i and sub-capacity w, compare skipping it—preserving DP[i-1][w]—against taking it (if wᵢ ≤ w), gaining vᵢ plus the optimal value for the remaining capacity DP[i-1][w - wᵢ].',
      complexityTitle: 'Complexity Analysis',
      timeLabel: 'Time Complexity: O(n × W)',
      timeDesc:
        'Computes n × W table states in O(1) per cell, followed by an O(n) backtracking pass to reconstruct selected items.',
      spaceLabel: 'Space Complexity: O(n × W)',
      spaceDesc:
        'Stores the full (n + 1) × (W + 1) DP matrix so the exact optimal subset can be reconstructed and inspected.',
      recurrenceTitle: 'Recurrence Relation',
      pseudocodeTitle: 'Bottom-Up DP Pseudocode',
      pseudocodeActiveLine: 'Active step',
    },
    footer: {
      note: 'PACKLAB — Interactive 0/1 Knapsack Dynamic Programming Visualizer. Pure client-side TypeScript engine.',
    },
  },
  ar: {
    dir: 'rtl',
    brand: {
      name: 'PACKLAB',
      tagline: 'مختبر خوارزمية حقيبة الظهر 0/1 بالبرمجة الديناميكية',
      badge: 'محرك DP',
    },
    nav: {
      skipToMain: 'انتقل إلى المحتوى الرئيسي',
      workspace: 'جدول البرمجة',
      solution: 'الحل الأمثل',
      guide: 'شرح الخوارزمية',
      languageToggle: 'EN',
      languageLabel: 'التبديل إلى اللغة الإنجليزية (LTR)',
    },
    hero: {
      title: 'مُحاكاة خوارزمية حقيبة الظهر 0/1',
      subtitle:
        'استكشف البرمجة الديناميكية (Dynamic Programming) خليةً بخلية. راقب قرار الأخذ أو الترك في كل خطوة وتتبع استخراج الحل الأمثل لحظيًا.',
      statItems: 'العناصر (n)',
      statCapacity: 'السعة (W)',
      statSubproblems: 'حالات DP',
      statComplexity: 'الزمن / الذاكرة',
    },
    presets: {
      label: 'مثال جاهز',
      expedition: 'معدات الرحلة',
      benchmark: 'اختبار قياسي (A–D ← 110)',
      greedyTrap: 'فخ الخوارزمية الجشعة',
    },
    capacityPanel: {
      title: 'سعة الحقيبة (Capacity)',
      subtitle: 'الحد الأقصى الصحيح للوزن W',
      label: 'السعة (W)',
      unit: 'وزن',
      maxHint: 'النطاق: 0 – 20',
    },
    itemsPanel: {
      title: 'قائمة العناصر',
      countLabel: 'عنصر',
      addItem: 'إضافة عنصر',
      editItem: 'تعديل العنصر',
      saveChanges: 'حفظ',
      cancel: 'إلغاء',
      nameLabel: 'اسم العنصر',
      namePlaceholder: 'مثال: بوصلة…',
      weightLabel: 'الوزن (Weight)',
      valueLabel: 'القيمة (Value)',
      colorLabel: 'اللون المميز',
      weightShort: 'وزن',
      valueShort: 'قيمة',
      ratioShort: 'ق/و',
      emptyState: 'لا توجد عناصر حالياً. أضف عنصراً أو اختر مثالاً جاهزاً لتشغيل الخوارزمية.',
      maxItemsReached: 'الحد الأقصى 10 عناصر للحفاظ على وضوح جدول DP.',
      statusSelected: 'مُختار',
      statusRejected: 'مُستبعد',
      statusEvaluating: 'قيد الفحص',
      editAria: 'تعديل العنصر',
      deleteAria: 'حذف العنصر',
    },
    validation: {
      nameRequired: 'يجب إدخال اسم للعنصر.',
      nameTooLong: 'يجب ألا يتجاوز الاسم 24 حرفاً.',
      nameDuplicate: 'يوجد عنصر آخر بنفس الاسم بالفعل.',
      weightInvalid: 'يجب أن يكون الوزن عدداً صحيحاً موجباً (1 فأكثر).',
      weightTooHigh: 'يجب ألا يتجاوز الوزن 25.',
      valueInvalid: 'يجب أن تكون القيمة رقماً غير سالب (0 فأكثر).',
      valueTooHigh: 'يجب ألا تتجاوز القيمة 10,000.',
      capacityInvalid: 'يجب أن تكون السعة عدداً صحيحاً غير سالب (0 فأكثر).',
      capacityTooHigh: 'الحد الأقصى للسعة هو 20 لضمان وضوح الجدول.',
    },
    controls: {
      start: 'تشغيل',
      pause: 'إيقاف مؤقت',
      resume: 'استئناف',
      prevStep: 'السابق',
      nextStep: 'الخطوة التالية',
      runAuto: 'تشغيل تلقائي',
      reset: 'إعادة تعيين',
      jumpToEnd: 'النتيجة النهائية',
      speedLabel: 'السرعة',
      stepCounter: 'الخطوة',
      keyboardHint: 'Space: تشغيل/إيقاف · ←/→: تنقل · R: إعادة',
      phaseInit: 'تهيئة الحالات الأساسية',
      phaseCompute: 'حساب جدول DP',
      phaseBacktrack: 'تتبع المسار الأمثل',
      phaseComplete: 'اكتمل الحل الأمثل',
    },
    inspector: {
      title: 'مُحلّل العملية الحالية',
      cellLabel: 'الخلية الحالية',
      itemLabel: 'العنصر الحالي',
      subCapacityLabel: 'السعة الفرعية',
      excludeBranch: 'ترك العنصر (Skip)',
      includeBranch: 'أخذ العنصر (Take)',
      cannotFitTag: 'يتجاوز السعة',
      decisionInit: 'حالة أساسية = 0',
      decisionTake: 'أخذ العنصر',
      decisionSkip: 'ترك العنصر',
      decisionTieSkip: 'تساوٍ ← ترك',
      decisionCannotFit: 'أثقل من السعة ← ترك',
      decisionBacktrackTake: 'مشمول في الحقيبة',
      decisionBacktrackSkip: 'غير مشمول',
      decisionComplete: 'تم إيجاد الحل الأمثل',
      explainInit:
        'تهيئة الصف 0 (بدون عناصر) والعمود 0 (سعة صفرية) بالقيمة 0؛ إذ لا يمكن تحقيق قيمة دون عناصر أو سعة.',
      explainCannotFit: (itemName, wItem, cap, prevVal) =>
        `وزن "${itemName}" هو ${wItem} ويتجاوز السعة الفرعية الحالية ${cap}. ننسخ قيمة الصف السابق DP[i-1][w] = ${prevVal}.`,
      explainTake: (itemName, val, prevRem, incVal, excVal) =>
        `أخذ "${itemName}" يعطي ${val} + ${prevRem} = ${incVal}، وهي أعلى من تركه (${excVal}). نعتمد القيمة ${incVal}.`,
      explainSkip: (itemName, incVal, excVal) =>
        `ترك "${itemName}" يحافظ على ${excVal}، وهي أعلى من أخذه (${incVal}). نحتفظ بالقيمة ${excVal}.`,
      explainTieSkip: (itemName, val) =>
        `الأخذ والترك للعنصر "${itemName}" يعطيان نفس القيمة (${val}). نُبقي الحل السابق لتجنب وزن إضافي.`,
      explainBacktrackTake: (itemName, row, col, nextCol) =>
        `بما أن DP[${row}][${col}] > DP[${row - 1}][${col}] فهذا يثبت اختيار "${itemName}". نضيفه للحقيبة وننتقل إلى السعة المتبقية w = ${nextCol}.`,
      explainBacktrackSkip: (itemName, row, col) =>
        `بما أن DP[${row}][${col}] تساوي DP[${row - 1}][${col}] فإن "${itemName}" لم يُؤخذ. ننتقل مباشرة للأعلى إلى الصف ${row - 1}.`,
      explainComplete: (maxVal, count, totalW, cap) =>
        `اكتملت البرمجة الديناميكية. القيمة العظمى هي ${maxVal} باستخدام ${count} عنصر/عناصر بوزن إجمالي ${totalW} من أصل ${cap}.`,
    },
    dpTable: {
      title: 'جدول البرمجة الديناميكية — DP[i][w]',
      subtitle: 'الصفوف تمثل العناصر (0..n) والأعمدة تمثل السعات الفرعية (0..W). اضغط على أي خلية محسوبة لمعاينة خطوتها.',
      rowHeaderItem: 'العنصر i',
      baseRowLabel: '0 · فارغ',
      capacityHeader: 'w',
      clickToInspect: 'معاينة الخطوة',
      legendActive: 'الخلية الحالية',
      legendExclude: 'مرجع الترك DP[i-1][w]',
      legendInclude: 'مرجع الأخذ DP[i-1][w-wᵢ]',
      legendBacktrack: 'مسار الحل الأمثل',
      legendUncomputed: 'قيد الانتظار',
      emptyTableHint: 'أضف عنصراً واحداً على الأقل وسعة ≥ 1 لمشاهدة حساب الخلايا.',
    },
    solution: {
      title: 'الحل الأمثل وتمثيل الحقيبة (Optimal Solution)',
      subtitle: 'مستخرج مباشرة من جدول DP المكتمل عبر التتبع العكسي (Backtracking).',
      inProgressBanner: 'المحاكاة لا تزال قيد التنفيذ. يمكنك متابعة الخطوات أو الانتقال مباشرة للنتيجة النهائية.',
      revealNow: 'الانتقال للحل الأمثل',
      optimalValue: 'القيمة العظمى',
      totalWeight: 'الوزن الإجمالي',
      remainingCapacity: 'السعة المتبقية',
      utilization: 'نسبة الامتلاء',
      packVisualizerTitle: 'توزيع الوزن داخل الحقيبة',
      emptySpaceLabel: 'مساحة فارغة',
      zeroCapacityNotice: 'سعة الحقيبة تساوي 0 — لا يمكن وضع أي عنصر.',
      selectedTitle: 'العناصر المختارة',
      rejectedTitle: 'العناصر المستبعدة',
      noneSelected: 'لم يتم اختيار أي عنصر لهذه الإعدادات.',
      noneRejected: 'جميع العناصر المتاحة دخلت ضمن الحل الأمثل!',
      weightUnit: 'وزن',
      valuePrefix: 'قيمة',
    },
    guide: {
      title: 'كيف تعمل خوارزمية حقيبة الظهر 0/1 بالبرمجة الديناميكية؟',
      subtitle: 'المفهوم الأساسي، علاقة التكرار، تحليل التعقيد، والشيفرة الوصفية المتزامنة.',
      whatTitle: 'مسألة حقيبة الظهر 0/1',
      whatBody:
        'لدينا n من العناصر لكل منها وزن صحيح موجب wᵢ وقيمة vᵢ، وحقيبة بسعة قصوى W. الهدف اختيار مجموعة جزئية تحقق أكبر قيمة ممكنة دون تجاوز السعة W.',
      zeroOneTitle: 'لماذا 0/1؟ لا تجزئة ولا تكرار',
      zeroOneBody:
        'كل عنصر وحدة كاملة غير قابلة للتجزئة: إما أن تتركه (0) أو تأخذه كاملاً (1). لا يمكن أخذ جزء من عنصر، ولا يمكن تكرار نفس العنصر أكثر من مرة.',
      dpTitle: 'كيف تحل البرمجة الديناميكية المسألة؟',
      dpBody:
        'الخوارزمية الجشعة قد تفشل عندما يمنع عنصر ذو نسبة عالية تكوين توليفة أفضل. تقوم البرمجة الديناميكية بحل كل مسألة فرعية DP[i][w] مرة واحدة وإعادة استخدامها.',
      takeSkipTitle: 'الفرق بين الأخذ والترك',
      takeSkipBody:
        'لكل عنصر i وسعة فرعية w، نقارن بين تركه (الاحتفاظ بـ DP[i-1][w]) أو أخذه إذا كان wᵢ ≤ w لتحقيق vᵢ + DP[i-1][w - wᵢ]، ونختار القيمة الأكبر.',
      complexityTitle: 'تحليل التعقيد (Complexity)',
      timeLabel: 'التعقيد الزمني: O(n × W)',
      timeDesc:
        'يُحسب كل من n × W حالة في زمن ثابت O(1)، يتبعها مسار تتبع عكسي بزمن O(n) لاستخراج العناصر المختارة.',
      spaceLabel: 'التعقيد المكاني: O(n × W)',
      spaceDesc:
        'يُخزّن الجدول الكامل بأبعاد (n + 1) × (W + 1) لإتاحة استخراج العناصر المختارة وتفسير كل خطوة بصرياً.',
      recurrenceTitle: 'علاقة التكرار (Recurrence)',
      pseudocodeTitle: 'الشيفرة الوصفية (Pseudocode)',
      pseudocodeActiveLine: 'الخطوة النشطة',
    },
    footer: {
      note: 'PACKLAB — مختبر تفاعلي لخوارزمية حقيبة الظهر 0/1 بالبرمجة الديناميكية.',
    },
  },
};
