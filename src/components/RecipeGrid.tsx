import type { Recipe } from '../types';
import { RecipeCard } from './RecipeCard';
import { EmptyState, GridSkeleton } from './primitives';

interface RecipeGridProps {
  recipes: Recipe[];
  loading?: boolean;
  /** Render the first card in the wide editorial treatment. */
  featureFirst?: boolean;
  emptyTitle?: string;
  emptyBody?: string;
  emptyAction?: { label: string; to?: string; onClick?: () => void };
}

export function RecipeGrid({
  recipes,
  loading = false,
  featureFirst = false,
  emptyTitle = 'No recipes match those filters',
  emptyBody = 'Try widening the time or difficulty, or clear the filters to see the full collection.',
  emptyAction,
}: RecipeGridProps) {
  if (loading) return <GridSkeleton count={featureFirst ? 4 : 6} />;

  if (recipes.length === 0) {
    return <EmptyState title={emptyTitle} body={emptyBody} action={emptyAction} />;
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((recipe, index) => (
        <RecipeCard
          key={recipe.slug}
          recipe={recipe}
          priority={index < 3}
          featured={featureFirst && index === 0}
        />
      ))}
    </div>
  );
}
