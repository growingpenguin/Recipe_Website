import type { CategoryId, Difficulty } from '../types';

export type SortKey = 'newest' | 'popular' | 'time' | 'difficulty';

export interface Filters {
  category: CategoryId | 'all';
  difficulty: Difficulty | 'all';
  maxTime: number | 'all';
  sort: SortKey;
  query: string;
}

export const defaultFilters: Filters = {
  category: 'all',
  difficulty: 'all',
  maxTime: 'all',
  sort: 'newest',
  query: '',
};

export const sortLabels: Record<SortKey, string> = {
  newest: 'Newest first',
  popular: 'Most popular',
  time: 'Quickest first',
  difficulty: 'Easiest first',
};

export const timeOptions: { value: number | 'all'; label: string }[] = [
  { value: 'all', label: 'Any length' },
  { value: 30, label: 'Under 30 min' },
  { value: 60, label: 'Under 1 hr' },
  { value: 90, label: 'Under 1 hr 30' },
];

export const difficultyOptions: (Difficulty | 'all')[] = [
  'all',
  'Easy',
  'Intermediate',
  'Advanced',
];

export function isFiltered(filters: Filters): boolean {
  return (
    filters.category !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.maxTime !== 'all' ||
    filters.query.trim() !== ''
  );
}
