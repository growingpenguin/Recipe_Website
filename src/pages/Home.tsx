import { Link } from 'react-router-dom';
import { recipes, recipeBySlug, totalMinutes } from '../data/recipes';
import { tutorials } from '../data/tutorials';
import { categories } from '../data/categories';
import { HeroSection } from '../components/HeroSection';
import { RecipeCard } from '../components/RecipeCard';
import { TutorialCard } from '../components/TutorialCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';
import { Rating, Rule, DifficultyBadge } from '../components/primitives';
import { ArrowIcon, ClockIcon } from '../components/icons';
import { formatMinutes } from '../lib/format';
import { usePageTitle } from '../hooks/usePageTitle';

const HERO_SLUG = 'truffle-mushroom-risotto';
const WEEKLY_SLUG = 'herb-roasted-chicken';

export function Home() {
  usePageTitle('Gather & Graze — Cooking, considered');

  const hero = recipeBySlug.get(HERO_SLUG) ?? recipes[0]!;
  const weekly = recipeBySlug.get(WEEKLY_SLUG) ?? recipes[1]!;

  const featured = recipes
    .filter((recipe) => recipe.slug !== hero.slug && recipe.slug !== weekly.slug)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const latestTutorials = [...tutorials]
    .sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime())
    .slice(0, 3);

  return (
    <>
      <HeroSection recipe={hero} />

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <Rule className="mb-16" />
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-6">A cooking journal</p>
          <p className="font-display text-2xl leading-[1.5] text-charcoal sm:text-[1.75rem]">
            We write about cooking the way we would explain it standing beside you at the stove —
            the reasoning first, the measurements second, and never fifteen paragraphs before the
            ingredients.
          </p>
          <p className="mx-auto mt-7 max-w-2xl leading-relaxed text-stone">
            Every recipe here has been cooked repeatedly in a domestic kitchen with a domestic
            oven. Where a technique matters more than a recipe, we have written a tutorial for it
            instead.
          </p>
          <Link
            to="/about"
            className="group mt-8 inline-flex items-center gap-2 text-sm text-charcoal-soft transition-colors duration-300 hover:text-brass-deep"
          >
            Read our story
            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Featured recipes */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <SectionHeading
          eyebrow="Featured"
          title="Recipes worth clearing an evening for"
          intro="The dishes our readers return to most, each one written as a tutorial rather than a list of steps."
          link={{ to: '/recipes', label: 'All recipes' }}
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((recipe, index) => (
            <RecipeCard key={recipe.slug} recipe={recipe} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* Recipe of the week */}
      <section
        className="bg-ivory py-20 sm:py-28"
        aria-labelledby="weekly-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative order-2 lg:order-1">
              <SmartImage
                src={weekly.image}
                alt={weekly.imageAlt}
                fallbackLabel={weekly.title}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="aspect-4/5 w-full rounded-sm sm:aspect-4/3 lg:aspect-4/5"
              />
              <span className="absolute top-5 left-5 rounded-full bg-brass px-4 py-2 text-[0.6875rem] tracking-[0.14em] text-charcoal uppercase">
                Recipe of the week
              </span>
            </div>

            <div className="order-1 lg:order-2">
              <p className="eyebrow mb-5">This week we are cooking</p>
              <h2 id="weekly-heading" className="mb-6 text-4xl leading-tight sm:text-5xl">
                {weekly.title}
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-charcoal-soft">
                {weekly.description}
              </p>
              <p className="mb-8 leading-relaxed text-stone">{weekly.intro[0]}</p>

              <dl className="mb-9 grid grid-cols-2 gap-6 border-y border-beige-deep py-6 sm:grid-cols-4">
                <div>
                  <dt className="eyebrow mb-1.5">Prep</dt>
                  <dd className="font-display text-lg">{formatMinutes(weekly.prepMinutes)}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5">Cook</dt>
                  <dd className="font-display text-lg">{formatMinutes(weekly.cookMinutes)}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5">Level</dt>
                  <dd className="font-display text-lg">{weekly.difficulty}</dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5">Rating</dt>
                  <dd className="font-display text-lg tabular-nums">
                    {weekly.rating.toFixed(1)}
                  </dd>
                </div>
              </dl>

              <Link
                to={`/recipes/${weekly.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-brass-deep"
              >
                Cook this recipe
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest tutorials */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeading
          eyebrow="Technique"
          title="Latest cooking tutorials"
          intro="Skills that outlast any single recipe. Learn one properly and a hundred dishes get easier."
          link={{ to: '/tutorials', label: 'All tutorials' }}
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {latestTutorials.map((tutorial, index) => (
            <TutorialCard key={tutorial.slug} tutorial={tutorial} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* Popular categories */}
      <section className="border-y border-beige-deep bg-ivory py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Browse"
            title="Popular categories"
            intro="Start where your appetite is."
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.slice(0, 4).map((category) => (
              <li key={category.id}>
                <Link
                  to={`/recipes?category=${category.id}`}
                  className="group relative block overflow-hidden rounded-sm"
                >
                  <SmartImage
                    src={category.image}
                    alt=""
                    fallbackLabel={category.name}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-3/4 w-full transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <span className="block font-display text-2xl text-cream">
                      {category.name}
                    </span>
                    <span className="mt-1.5 block text-sm leading-snug text-cream/70">
                      {category.blurb}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-2.5">
            {categories.slice(4).map((category) => (
              <li key={category.id}>
                <Link
                  to={`/recipes?category=${category.id}`}
                  className="inline-flex rounded-full border border-beige-deep bg-cream px-5 py-2.5 text-sm text-charcoal-soft transition-all duration-300 hover:border-brass hover:text-brass-deep"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick picks */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <SectionHeading
          eyebrow="On a weeknight"
          title="Under an hour, start to finish"
          link={{ to: '/recipes?maxTime=60', label: 'More quick recipes' }}
        />
        <ul className="divide-y divide-beige-deep border-y border-beige-deep">
          {recipes
            .filter((recipe) => totalMinutes(recipe) <= 60)
            .slice(0, 4)
            .map((recipe) => (
              <li key={recipe.slug}>
                <Link
                  to={`/recipes/${recipe.slug}`}
                  className="group flex flex-wrap items-center gap-x-6 gap-y-2 py-6 transition-colors duration-300"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-2xl transition-colors duration-300 group-hover:text-brass-deep">
                      {recipe.title}
                    </span>
                    <span className="mt-1 block text-sm text-stone">{recipe.description}</span>
                  </span>
                  <span className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 text-sm text-charcoal-soft">
                      <ClockIcon className="h-4 w-4 text-stone" />
                      {formatMinutes(totalMinutes(recipe))}
                    </span>
                    <DifficultyBadge level={recipe.difficulty} />
                    <Rating value={recipe.rating} />
                    <ArrowIcon className="h-4 w-4 text-stone transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brass-deep" />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <NewsletterSection />
    </>
  );
}
