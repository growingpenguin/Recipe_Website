import { describe, it, expect } from 'vitest';
import { filterAndSort } from './filterRecipes';
import { defaultFilters } from './filters';
import { recipes, totalMinutes, categoriesOf } from '../data/recipes';

describe('filterAndSort', () => {
  it('returns every recipe with default filters', () => {
    expect(filterAndSort(recipes, defaultFilters)).toHaveLength(recipes.length);
  });

  it('filters by primary and secondary category', () => {
    const result = filterAndSort(recipes, { ...defaultFilters, category: 'vegetarian' });
    expect(result.length).toBeGreaterThan(0);
    for (const recipe of result) {
      expect(categoriesOf(recipe)).toContain('vegetarian');
    }
  });

  it('filters by difficulty', () => {
    const result = filterAndSort(recipes, { ...defaultFilters, difficulty: 'Advanced' });
    expect(result.every((r) => r.difficulty === 'Advanced')).toBe(true);
  });

  it('filters by total time, not prep time alone', () => {
    const result = filterAndSort(recipes, { ...defaultFilters, maxTime: 30 });
    expect(result.every((r) => totalMinutes(r) <= 30)).toBe(true);
  });

  it('matches the query against title, description and tags', () => {
    const byTitle = filterAndSort(recipes, { ...defaultFilters, query: 'risotto' });
    expect(byTitle.map((r) => r.slug)).toContain('truffle-mushroom-risotto');

    const byTag = filterAndSort(recipes, { ...defaultFilters, query: 'ganache' });
    expect(byTag.map((r) => r.slug)).toContain('dark-chocolate-tart');
  });

  it('returns an empty array when nothing matches', () => {
    expect(filterAndSort(recipes, { ...defaultFilters, query: 'zzzznope' })).toEqual([]);
  });

  it('sorts by quickest first', () => {
    const result = filterAndSort(recipes, { ...defaultFilters, sort: 'time' });
    const times = result.map(totalMinutes);
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  it('sorts by newest first', () => {
    const result = filterAndSort(recipes, { ...defaultFilters, sort: 'newest' });
    const dates = result.map((r) => new Date(r.published).getTime());
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it('sorts easiest first', () => {
    const result = filterAndSort(recipes, { ...defaultFilters, sort: 'difficulty' });
    expect(result[0]?.difficulty).toBe('Easy');
    expect(result[result.length - 1]?.difficulty).toBe('Advanced');
  });

  it('does not mutate the input array', () => {
    const snapshot = recipes.map((r) => r.slug);
    filterAndSort(recipes, { ...defaultFilters, sort: 'time' });
    expect(recipes.map((r) => r.slug)).toEqual(snapshot);
  });
});
