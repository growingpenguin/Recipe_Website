import { Link, useParams } from 'react-router-dom';
import { getTutorial } from '../data/tutorials';
import { recipeBySlug } from '../data/recipes';
import { topicById } from '../data/categories';
import { SmartImage } from '../components/SmartImage';
import { RecipeCard } from '../components/RecipeCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { MetaItem, Rule } from '../components/primitives';
import { ArrowIcon } from '../components/icons';
import { formatMinutes, formatDate } from '../lib/format';
import { usePageTitle } from '../hooks/usePageTitle';
import { NotFound } from './NotFound';

export function TutorialDetail() {
  const { slug } = useParams<{ slug: string }>();
  const tutorial = getTutorial(slug);

  usePageTitle(tutorial ? tutorial.title : 'Tutorial not found');

  if (!tutorial) {
    return (
      <NotFound
        title="We cannot find that tutorial"
        body="The link may be out of date. The full technique library is a click away."
        actionLabel="Browse all tutorials"
        actionTo="/tutorials"
      />
    );
  }

  const topic = topicById.get(tutorial.topic);
  const relatedRecipes = tutorial.relatedRecipeSlugs
    .map((s) => recipeBySlug.get(s))
    .filter((r) => r !== undefined);

  return (
    <article>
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
              <Link to="/tutorials" className="transition-colors hover:text-brass-deep">
                Tutorials
              </Link>
            </li>
            {topic && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    to={`/tutorials?topic=${topic.id}`}
                    className="transition-colors hover:text-brass-deep"
                  >
                    {topic.name}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-5">{topic?.name ?? 'Technique'}</p>
          <h1 className="mb-6 text-[2.5rem] leading-[1.08] sm:text-6xl">{tutorial.title}</h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-charcoal-soft">
            {tutorial.overview}
          </p>
          <p className="mt-6 text-xs text-stone">Published {formatDate(tutorial.published)}</p>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-6xl px-5 sm:px-8 lg:px-12">
        <SmartImage
          src={tutorial.image}
          alt={tutorial.imageAlt}
          fallbackLabel={tutorial.title}
          priority
          sizes="(min-width: 1024px) 72rem, 100vw"
          className="aspect-4/3 w-full rounded-sm sm:aspect-16/9"
        />
      </div>

      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <dl className="mt-12 grid grid-cols-3 gap-6 border-y border-beige-deep py-8">
          <MetaItem label="Skill level" value={tutorial.skillLevel} />
          <MetaItem label="Time to learn" value={formatMinutes(tutorial.learnMinutes)} />
          <MetaItem label="Lessons" value={String(tutorial.lessons.length)} />
        </dl>
      </div>

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        {tutorial.intro.map((paragraph, index) => (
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
      </section>

      <Rule />

      {/* The lesson */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="mb-10 text-3xl">The lesson</h2>
        <ol className="space-y-10">
          {tutorial.lessons.map((lesson, index) => (
            <li key={lesson.title} className="flex gap-6">
              <span
                aria-hidden="true"
                className="mt-1 shrink-0 font-display text-4xl leading-none text-beige-deep tabular-nums"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="mb-3 text-xl leading-snug">{lesson.title}</h3>
                <p className="text-[1.0625rem] leading-[1.75] text-charcoal-soft">
                  {lesson.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-16 rounded-sm border border-olive/25 bg-olive/[0.06] p-7 sm:p-9">
          <h2 className="mb-6 text-2xl">Practical tips</h2>
          <ul className="space-y-5">
            {tutorial.practicalTips.map((tip) => (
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
      </section>

      {relatedRecipes.length > 0 && (
        <section className="border-t border-beige-deep bg-ivory py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow mb-3">Put it to work</p>
                <h2 className="text-4xl">Recipes that use this technique</h2>
              </div>
              <Link
                to="/tutorials"
                className="group inline-flex items-center gap-2 border-b border-beige-deep pb-1 text-sm text-charcoal-soft transition-colors hover:border-brass hover:text-brass-deep"
              >
                More tutorials
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRecipes.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
    </article>
  );
}
