import { Link } from 'react-router-dom';
import type { Recipe } from '../types';
import { SmartImage } from './SmartImage';
import { Rating, DifficultyBadge } from './primitives';
import { ArrowIcon, ClockIcon } from './icons';
import { formatMinutes } from '../lib/format';
import { totalMinutes } from '../data/recipes';
import { categoryById } from '../data/categories';

export function HeroSection({ recipe }: { recipe: Recipe }) {
  const category = categoryById.get(recipe.category);

  return (
    <section className="relative" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-4 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="animate-rise lg:col-span-5">
            <p className="eyebrow mb-5">
              Featured tutorial{category ? ` · ${category.name}` : ''}
            </p>

            <h1
              id="hero-heading"
              className="mb-6 text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem]"
            >
              {recipe.title}
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-charcoal-soft">
              {recipe.description}
            </p>

            <div className="mb-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center gap-1.5 text-sm text-charcoal-soft">
                <ClockIcon className="h-4 w-4 text-stone" />
                {formatMinutes(totalMinutes(recipe))}
              </span>
              <DifficultyBadge level={recipe.difficulty} />
              <Rating value={recipe.rating} count={recipe.reviewCount} />
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/recipes/${recipe.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-cream transition-all duration-300 ease-[var(--ease-editorial)] hover:bg-brass-deep"
              >
                Start the tutorial
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/recipes"
                className="inline-flex items-center rounded-full border border-beige-deep bg-ivory px-7 py-3.5 text-sm font-medium text-charcoal transition-all duration-300 hover:border-brass hover:text-brass-deep"
              >
                Browse all recipes
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <SmartImage
                src={recipe.image}
                alt={recipe.imageAlt}
                fallbackLabel={recipe.title}
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="aspect-4/3 w-full rounded-sm lg:aspect-16/11"
              />
              {/* Offset frame — a small editorial flourish rather than a drop shadow. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-sm border border-beige-deep lg:block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
