import { Link, useParams } from 'react-router-dom';
import { getRecipe, getRelated, totalMinutes } from '../data/recipes';
import { categoryById } from '../data/categories';
import { SmartImage } from '../components/SmartImage';
import { IngredientChecklist } from '../components/IngredientChecklist';
import { RecipeSteps } from '../components/RecipeSteps';
import { RecipeCard } from '../components/RecipeCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { Rating, MetaItem, Rule, DifficultyBadge, Pill } from '../components/primitives';
import { BookmarkIcon, PrintIcon, ArrowIcon } from '../components/icons';
import { formatMinutes, formatDate } from '../lib/format';
import { useSavedRecipes } from '../hooks/useSavedRecipes';
import { usePageTitle } from '../hooks/usePageTitle';
import { NotFound } from './NotFound';

export function RecipeDetail() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = getRecipe(slug);
  const { isSaved, toggle } = useSavedRecipes();

  usePageTitle(recipe ? recipe.title : 'Recipe not found');

  if (!recipe) {
    return (
      <NotFound
        title="We cannot find that recipe"
        body="The link may be out of date, or the recipe may have been renamed. The full collection is a click away."
        actionLabel="Browse all recipes"
        actionTo="/recipes"
      />
    );
  }

  const saved = isSaved(recipe.slug);
  const category = categoryById.get(recipe.category);
  const related = getRelated(recipe);

  return (
    <article>
      {/* Hero */}
      <header className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-stone">
            <li>
              <Link to="/" className="transition-colors hover:text-brass-deep">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/recipes" className="transition-colors hover:text-brass-deep">
                Recipes
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    to={`/recipes?category=${category.id}`}
                    className="transition-colors hover:text-brass-deep"
                  >
                    {category.name}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">{category?.name ?? 'Recipe'}</p>
          <h1 className="mb-6 text-[2.5rem] leading-[1.08] sm:text-6xl">{recipe.title}</h1>
          <p className="mx-auto mb-7 max-w-2xl text-lg leading-relaxed text-charcoal-soft">
            {recipe.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Rating value={recipe.rating} count={recipe.reviewCount} />
            <span className="text-xs text-stone">Published {formatDate(recipe.published)}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-6xl px-5 sm:px-8 lg:px-12">
        <SmartImage
          src={recipe.image}
          alt={recipe.imageAlt}
          fallbackLabel={recipe.title}
          priority
          sizes="(min-width: 1024px) 72rem, 100vw"
          className="aspect-4/3 w-full rounded-sm sm:aspect-16/9"
        />
      </div>

      {/* Meta bar + actions */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <dl className="mt-12 grid grid-cols-2 gap-y-8 border-y border-beige-deep py-8 sm:grid-cols-4">
          <MetaItem label="Prep time" value={formatMinutes(recipe.prepMinutes)} />
          <MetaItem label="Cook time" value={formatMinutes(recipe.cookMinutes)} />
          <MetaItem label="Serves" value={recipe.serves} />
          <MetaItem label="Difficulty" value={recipe.difficulty} />
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 print:hidden">
          <button
            type="button"
            onClick={() => toggle(recipe.slug)}
            aria-pressed={saved}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ease-[var(--ease-editorial)] ${
              saved
                ? 'bg-olive text-ivory hover:bg-olive-deep'
                : 'bg-charcoal text-cream hover:bg-brass-deep'
            }`}
          >
            <BookmarkIcon className="h-4 w-4" filled={saved} />
            {saved ? 'Saved to your collection' : 'Save this recipe'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-beige-deep bg-ivory px-6 py-3 text-sm font-medium text-charcoal transition-all duration-300 hover:border-brass hover:text-brass-deep"
          >
            <PrintIcon className="h-4 w-4" />
            Print recipe
          </button>
        </div>
      </div>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        {recipe.intro.map((paragraph, index) => (
          <p
            key={index}
            className={`text-[1.0625rem] leading-[1.8] text-charcoal-soft ${
              index === 0
                ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-brass'
                : 'mt-6'
            }`}
          >
            {paragraph}
          </p>
        ))}

        <ul className="mt-8 flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <li key={tag}>
              <Pill>{tag}</Pill>
            </li>
          ))}
        </ul>
      </section>

      <Rule />

      {/* Ingredients + equipment, then method */}
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-sm border border-beige-deep bg-ivory p-7">
                <IngredientChecklist groups={recipe.ingredientGroups} />
              </div>

              <div className="mt-8 rounded-sm border border-beige-deep bg-ivory p-7">
                <h2 className="mb-5 text-xl">Equipment</h2>
                <ul className="space-y-2.5">
                  {recipe.equipment.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-charcoal-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <RecipeSteps stages={recipe.stages} />

            {/* Chef's tips */}
            <section className="mt-16 rounded-sm border border-olive/25 bg-olive/[0.06] p-7 sm:p-9">
              <h2 className="mb-6 text-2xl">Chef’s tips</h2>
              <ul className="space-y-5">
                {recipe.chefTips.map((tip) => (
                  <li key={tip} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-olive"
                    />
                    <p className="text-[0.9375rem] leading-relaxed text-charcoal-soft">{tip}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Common mistakes */}
            <section className="mt-10">
              <h2 className="mb-6 text-2xl">Common mistakes to avoid</h2>
              <ul className="space-y-4">
                {recipe.commonMistakes.map((entry) => (
                  <li
                    key={entry.mistake}
                    className="rounded-sm border border-beige-deep bg-ivory p-6"
                  >
                    <h3 className="mb-2 font-display text-lg text-charcoal">{entry.mistake}</h3>
                    <p className="text-[0.9375rem] leading-relaxed text-charcoal-soft">
                      {entry.fix}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Nutrition */}
            <section className="mt-10 rounded-sm border border-beige-deep bg-ivory p-7 sm:p-9">
              <h2 className="mb-2 text-2xl">Nutrition</h2>
              <p className="mb-7 text-xs text-stone">
                Estimated per serving. Values will vary with ingredients and portion size.
              </p>
              <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                <MetaItem label="Calories" value={`${recipe.nutrition.calories} kcal`} />
                <MetaItem label="Protein" value={recipe.nutrition.protein} />
                <MetaItem label="Carbohydrate" value={recipe.nutrition.carbs} />
                <MetaItem label="Fat" value={recipe.nutrition.fat} />
                <MetaItem label="Fibre" value={recipe.nutrition.fibre} />
                <MetaItem label="Sodium" value={recipe.nutrition.sodium} />
              </dl>
            </section>

            <div className="mt-10 flex flex-wrap items-center gap-3 print:hidden">
              <DifficultyBadge level={recipe.difficulty} />
              <span className="text-sm text-stone">
                Total time {formatMinutes(totalMinutes(recipe))} · {recipe.serves}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-beige-deep bg-ivory py-20 print:hidden">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-3">Keep cooking</p>
                <h2 className="text-4xl">Recipes that go well with this</h2>
              </div>
              <Link
                to="/recipes"
                className="group inline-flex items-center gap-2 border-b border-beige-deep pb-1 text-sm text-charcoal-soft transition-colors hover:border-brass hover:text-brass-deep"
              >
                All recipes
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <RecipeCard key={item.slug} recipe={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="print:hidden">
        <NewsletterSection />
      </div>
    </article>
  );
}
