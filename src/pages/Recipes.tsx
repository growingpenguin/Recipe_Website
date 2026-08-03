import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { recipes } from '../data/recipes';
import { RecipeFilters } from '../components/RecipeFilters';
import { RecipeGrid } from '../components/RecipeGrid';
import { filterAndSort } from '../lib/filterRecipes';
import { isFiltered, type Filters, type SortKey } from '../lib/filters';
import { NewsletterSection } from '../components/NewsletterSection';
import { usePageTitle } from '../hooks/usePageTitle';
import type { CategoryId, Difficulty } from '../types';
import { categories } from '../data/categories';

const validCategories = new Set(categories.map((c) => c.id));
const validDifficulties = new Set<Difficulty>(['Easy', 'Intermediate', 'Advanced']);
const validSorts = new Set<SortKey>(['newest', 'popular', 'time', 'difficulty']);

/** Filters live in the URL so a filtered view can be linked and shared. */
function fromParams(params: URLSearchParams): Filters {
  const category = params.get('category');
  const difficulty = params.get('difficulty');
  const maxTime = Number(params.get('maxTime'));
  const sort = params.get('sort');

  return {
    category:
      category && validCategories.has(category as CategoryId)
        ? (category as CategoryId)
        : 'all',
    difficulty:
      difficulty && validDifficulties.has(difficulty as Difficulty)
        ? (difficulty as Difficulty)
        : 'all',
    maxTime: Number.isFinite(maxTime) && maxTime > 0 ? maxTime : 'all',
    sort: sort && validSorts.has(sort as SortKey) ? (sort as SortKey) : 'newest',
    query: params.get('q') ?? '',
  };
}

function toParams(filters: Filters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.category !== 'all') params.set('category', filters.category);
  if (filters.difficulty !== 'all') params.set('difficulty', filters.difficulty);
  if (filters.maxTime !== 'all') params.set('maxTime', String(filters.maxTime));
  if (filters.sort !== 'newest') params.set('sort', filters.sort);
  if (filters.query.trim()) params.set('q', filters.query.trim());
  return params;
}

export function Recipes() {
  usePageTitle('All recipes');

  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => fromParams(searchParams), [searchParams]);

  // A brief skeleton on filter change. The data is local, so this exists purely
  // to keep the grid from snapping between result sets; it is driven from the
  // handlers rather than an effect so no render cascade is involved.
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const showBriefLoading = useCallback(() => {
    window.clearTimeout(timer.current);
    setLoading(true);
    timer.current = window.setTimeout(() => setLoading(false), 220);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onChange = useCallback(
    (next: Partial<Filters>) => {
      showBriefLoading();
      setSearchParams(toParams({ ...filters, ...next }), { replace: true });
    },
    [filters, setSearchParams, showBriefLoading],
  );

  const onReset = useCallback(() => {
    showBriefLoading();
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams, showBriefLoading]);

  const results = useMemo(() => filterAndSort(recipes, filters), [filters]);
  const filtered = isFiltered(filters);

  return (
    <>
      <header className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:px-12">
        <p className="eyebrow mb-4">The collection</p>
        <h1 className="max-w-3xl text-5xl leading-[1.08] sm:text-6xl">
          Every recipe, filtered to what you actually feel like cooking
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal-soft">
          {recipes.length} recipes, each tested in a home kitchen. Narrow by course, by how long
          you have, or by how much attention you are willing to give it.
        </p>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
        <RecipeFilters
          filters={filters}
          onChange={onChange}
          onReset={onReset}
          resultCount={results.length}
          totalCount={recipes.length}
        />

        <RecipeGrid
          recipes={results}
          loading={loading}
          featureFirst={!filtered}
          emptyAction={filtered ? { label: 'Clear all filters', onClick: onReset } : undefined}
        />
      </div>

      <NewsletterSection />
    </>
  );
}
