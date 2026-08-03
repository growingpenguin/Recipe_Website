import { Link } from 'react-router-dom';
import type { Recipe } from '../types';
import { SmartImage } from './SmartImage';
import { Rating, DifficultyBadge } from './primitives';
import { ClockIcon, BookmarkIcon } from './icons';
import { formatMinutes } from '../lib/format';
import { totalMinutes } from '../data/recipes';
import { categoryById } from '../data/categories';
import { useSavedRecipes } from '../hooks/useSavedRecipes';

interface RecipeCardProps {
  recipe: Recipe;
  priority?: boolean;
  /** Wider treatment used for the first card in an editorial grid. */
  featured?: boolean;
}

export function RecipeCard({ recipe, priority = false, featured = false }: RecipeCardProps) {
  const { isSaved, toggle } = useSavedRecipes();
  const saved = isSaved(recipe.slug);
  const category = categoryById.get(recipe.category);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-sm border border-beige-deep/70 bg-ivory transition-all duration-500 ease-[var(--ease-editorial)] hover:-translate-y-1 hover:border-beige-deep hover:shadow-[0_18px_40px_-24px_rgba(44,42,38,0.35)] ${
        featured ? 'sm:col-span-2 sm:flex-row' : ''
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? 'sm:w-1/2' : ''}`}>
        <SmartImage
          src={recipe.image}
          alt={recipe.imageAlt}
          fallbackLabel={recipe.title}
          priority={priority}
          sizes={featured ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
          className={`w-full transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04] ${
            featured ? 'aspect-4/3 sm:h-full' : 'aspect-4/3'
          }`}
        />

        <button
          type="button"
          onClick={() => toggle(recipe.slug)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
          className={`absolute top-3 right-3 z-10 rounded-full p-2.5 backdrop-blur-md transition-all duration-300 ${
            saved
              ? 'bg-brass text-ivory'
              : 'bg-ivory/85 text-charcoal-soft hover:bg-ivory hover:text-brass-deep'
          }`}
        >
          <BookmarkIcon className="h-4 w-4" filled={saved} />
        </button>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'sm:justify-center sm:p-8' : ''}`}>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {category && (
            <Link
              to={`/recipes?category=${category.id}`}
              className="eyebrow relative z-10 transition-colors hover:text-brass-deep"
            >
              {category.name}
            </Link>
          )}
        </div>

        <h3 className={`mb-2 leading-snug ${featured ? 'text-3xl' : 'text-xl'}`}>
          {/* Stretched link keeps the whole card clickable without nesting interactive elements. */}
          <Link
            to={`/recipes/${recipe.slug}`}
            className="transition-colors duration-300 before:absolute before:inset-0 before:content-[''] hover:text-brass-deep"
          >
            {recipe.title}
          </Link>
        </h3>

        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-stone">
          {recipe.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-charcoal-soft">
            <ClockIcon className="h-4 w-4 text-stone" />
            {formatMinutes(totalMinutes(recipe))}
          </span>
          <DifficultyBadge level={recipe.difficulty} />
          <Rating value={recipe.rating} count={recipe.reviewCount} className="ml-auto" />
        </div>
      </div>
    </article>
  );
}
