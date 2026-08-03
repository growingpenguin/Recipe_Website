import { recipeBySlug } from '../data/recipes';
import { RecipeGrid } from '../components/RecipeGrid';
import { Button } from '../components/primitives';
import { useSavedRecipes } from '../hooks/useSavedRecipes';
import { usePageTitle } from '../hooks/usePageTitle';

export function Saved() {
  usePageTitle('Saved recipes');

  const { saved, clear, count } = useSavedRecipes();

  // A saved slug can go stale if a recipe is renamed or removed.
  const items = saved.map((slug) => recipeBySlug.get(slug)).filter((r) => r !== undefined);
  const staleCount = saved.length - items.length;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20 lg:px-12">
      <header className="mb-12">
        <p className="eyebrow mb-4">Your collection</p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl leading-[1.08] sm:text-6xl">Saved recipes</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal-soft">
              {count === 0
                ? 'Anything you save is kept in this browser — no account, no sign-in.'
                : `${count} ${count === 1 ? 'recipe' : 'recipes'} kept in this browser. They will still be here next time.`}
            </p>
          </div>
          {count > 0 && (
            <Button variant="secondary" onClick={clear}>
              Clear all
            </Button>
          )}
        </div>

        {staleCount > 0 && (
          <p
            role="status"
            className="mt-6 rounded-sm border border-brass/40 bg-brass/[0.08] px-5 py-4 text-sm text-charcoal-soft"
          >
            {staleCount} saved {staleCount === 1 ? 'recipe is' : 'recipes are'} no longer
            available and {staleCount === 1 ? 'has' : 'have'} been hidden. Clearing your
            collection will remove {staleCount === 1 ? 'it' : 'them'} for good.
          </p>
        )}
      </header>

      <RecipeGrid
        recipes={items}
        emptyTitle="Nothing saved yet"
        emptyBody="Tap the bookmark on any recipe card and it will be waiting for you here. Saved recipes stay in this browser only."
        emptyAction={{ label: 'Browse the collection', to: '/recipes' }}
      />
    </div>
  );
}
