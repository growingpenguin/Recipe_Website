import type { Filters } from './filters';
import { categoriesOf, totalMinutes } from '../data/recipes';
import type { Difficulty, Recipe } from '../types';

const difficultyOrder: Record<Difficulty, number> = {
  Easy: 0,
  Intermediate: 1,
  Advanced: 2,
};

export function filterAndSort(recipes: Recipe[], filters: Filters): Recipe[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = recipes.filter((recipe) => {
    if (filters.category !== 'all' && !categoriesOf(recipe).includes(filters.category)) {
      return false;
    }
    if (filters.difficulty !== 'all' && recipe.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.maxTime !== 'all' && totalMinutes(recipe) > filters.maxTime) {
      return false;
    }
    if (query) {
      const haystack = [recipe.title, recipe.description, ...recipe.tags]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'popular':
        return b.rating * Math.log10(b.reviewCount + 1) - a.rating * Math.log10(a.reviewCount + 1);
      case 'time':
        return totalMinutes(a) - totalMinutes(b);
      case 'difficulty':
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      case 'newest':
      default:
        return new Date(b.published).getTime() - new Date(a.published).getTime();
    }
  });
}
