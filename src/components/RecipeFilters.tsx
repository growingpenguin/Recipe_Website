import type { Difficulty } from '../types';
import { categories } from '../data/categories';
import { SearchIcon, CloseIcon, ChevronIcon } from './icons';
import {
  difficultyOptions,
  isFiltered,
  sortLabels,
  timeOptions,
  type Filters,
  type SortKey,
} from '../lib/filters';

interface RecipeFiltersProps {
  filters: Filters;
  onChange: (next: Partial<Filters>) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
}

export function RecipeFilters({
  filters,
  onChange,
  onReset,
  resultCount,
  totalCount,
}: RecipeFiltersProps) {
  const filtered = isFiltered(filters);

  return (
    <section aria-label="Filter recipes" className="mb-14">
      <div className="mb-8">
        <label htmlFor="recipe-search" className="sr-only">
          Search within recipes
        </label>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-stone" />
          <input
            id="recipe-search"
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="Search the collection…"
            className="w-full rounded-full border border-beige-deep bg-ivory py-3.5 pr-4 pl-11 text-sm text-charcoal transition-colors duration-300 outline-none placeholder:text-stone/70 focus:border-brass"
          />
        </div>
      </div>

      <div className="mb-8">
        <h2 className="eyebrow mb-4">Category</h2>
        <ul className="flex flex-wrap gap-2">
          {[{ id: 'all' as const, name: 'All recipes' }, ...categories].map((category) => {
            const selected = filters.category === category.id;
            return (
              <li key={category.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onChange({ category: category.id })}
                  className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ease-[var(--ease-editorial)] ${
                    selected
                      ? 'border-charcoal bg-charcoal text-cream'
                      : 'border-beige-deep bg-ivory text-charcoal-soft hover:border-brass hover:text-brass-deep'
                  }`}
                >
                  {category.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-wrap items-end gap-x-6 gap-y-5">
        <Select
          id="filter-time"
          label="Preparation time"
          value={String(filters.maxTime)}
          onChange={(value) => onChange({ maxTime: value === 'all' ? 'all' : Number(value) })}
          options={timeOptions.map((option) => ({
            value: String(option.value),
            label: option.label,
          }))}
        />

        <Select
          id="filter-difficulty"
          label="Difficulty"
          value={filters.difficulty}
          onChange={(value) => onChange({ difficulty: value as Difficulty | 'all' })}
          options={difficultyOptions.map((option) => ({
            value: option,
            label: option === 'all' ? 'Any level' : option,
          }))}
        />

        <Select
          id="filter-sort"
          label="Sort by"
          value={filters.sort}
          onChange={(value) => onChange({ sort: value as SortKey })}
          options={(Object.keys(sortLabels) as SortKey[]).map((key) => ({
            value: key,
            label: sortLabels[key],
          }))}
        />

        <div className="ml-auto flex items-center gap-4 pb-1">
          <p aria-live="polite" className="text-sm text-stone">
            {resultCount === totalCount
              ? `${totalCount} recipes`
              : `${resultCount} of ${totalCount} recipes`}
          </p>
          {filtered && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-sm text-charcoal-soft transition-colors duration-300 hover:text-brass-deep"
            >
              <CloseIcon className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="min-w-[10rem]">
      <label htmlFor={id} className="eyebrow mb-2 block">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-full border border-beige-deep bg-ivory py-2.5 pr-10 pl-4 text-sm text-charcoal transition-colors duration-300 outline-none focus:border-brass"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronIcon className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-stone" />
      </div>
    </div>
  );
}
