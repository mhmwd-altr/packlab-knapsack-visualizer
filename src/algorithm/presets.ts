import type { KnapsackItem } from './types';

export const ITEM_COLORS = [
  '#C8FF3E', // Electric Lime
  '#38E1FF', // Lab Cyan
  '#F5A623', // Signal Amber
  '#FF6B57', // Coral Red
  '#52E5A8', // Mint Green
  '#7BA4FF', // Cobalt Sky
  '#FF84C8', // Magenta Rose
  '#E5D08F', // Warm Sand
] as const;

export interface KnapsackPreset {
  id: string;
  capacity: number;
  items: KnapsackItem[];
}

export const PRESETS: KnapsackPreset[] = [
  {
    id: 'expedition',
    capacity: 8,
    items: [
      { id: 'tent', name: 'Tent', weight: 4, value: 40, color: '#C8FF3E' },
      { id: 'laptop', name: 'Laptop', weight: 3, value: 50, color: '#38E1FF' },
      { id: 'food', name: 'Food', weight: 2, value: 30, color: '#F5A623' },
      { id: 'camera', name: 'Camera', weight: 5, value: 60, color: '#FF6B57' },
      { id: 'water', name: 'Water', weight: 1, value: 15, color: '#52E5A8' },
    ],
  },
  {
    id: 'benchmark',
    capacity: 8,
    items: [
      { id: 'item-a', name: 'Item A', weight: 4, value: 40, color: '#C8FF3E' },
      { id: 'item-b', name: 'Item B', weight: 3, value: 50, color: '#38E1FF' },
      { id: 'item-c', name: 'Item C', weight: 2, value: 30, color: '#F5A623' },
      { id: 'item-d', name: 'Item D', weight: 5, value: 60, color: '#FF6B57' },
    ],
  },
  {
    id: 'greedy-trap',
    capacity: 6,
    items: [
      { id: 'prism', name: 'Prism', weight: 4, value: 26, color: '#FF6B57' },
      { id: 'battery', name: 'Battery', weight: 3, value: 18, color: '#C8FF3E' },
      { id: 'sensor', name: 'Sensor', weight: 3, value: 18, color: '#38E1FF' },
      { id: 'fuse', name: 'Fuse', weight: 2, value: 4, color: '#F5A623' },
    ],
  },
];
