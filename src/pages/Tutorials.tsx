import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { tutorials } from '../data/tutorials';
import { topics } from '../data/categories';
import { TutorialCard } from '../components/TutorialCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { EmptyState } from '../components/primitives';
import { usePageTitle } from '../hooks/usePageTitle';
import type { TutorialTopic } from '../types';

const validTopics = new Set(topics.map((t) => t.id));

export function Tutorials() {
  usePageTitle('Cooking tutorials');

  const [searchParams, setSearchParams] = useSearchParams();
  const raw = searchParams.get('topic');
  const topic: TutorialTopic | 'all' =
    raw && validTopics.has(raw as TutorialTopic) ? (raw as TutorialTopic) : 'all';

  const filtered = useMemo(
    () => (topic === 'all' ? tutorials : tutorials.filter((t) => t.topic === topic)),
    [topic],
  );

  function select(next: TutorialTopic | 'all') {
    const params = new URLSearchParams();
    if (next !== 'all') params.set('topic', next);
    setSearchParams(params, { replace: true });
  }

  const activeTopic = topics.find((t) => t.id === topic);

  return (
    <>
      <header className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:px-12">
        <p className="eyebrow mb-4">The technique library</p>
        <h1 className="max-w-3xl text-5xl leading-[1.08] sm:text-6xl">
          Learn the technique and the recipes take care of themselves
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal-soft">
          Recipes tell you what to do once. Technique tells you what to do every time. These are
          the skills we would teach first, written as lessons rather than instructions.
        </p>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
        <section aria-label="Filter tutorials by topic" className="mb-14">
          <h2 className="eyebrow mb-4">Topics</h2>
          <ul className="flex flex-wrap gap-2">
            {[{ id: 'all' as const, name: 'All tutorials' }, ...topics].map((entry) => {
              const selected = topic === entry.id;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => select(entry.id)}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ease-[var(--ease-editorial)] ${
                      selected
                        ? 'border-charcoal bg-charcoal text-cream'
                        : 'border-beige-deep bg-ivory text-charcoal-soft hover:border-brass hover:text-brass-deep'
                    }`}
                  >
                    {entry.name}
                  </button>
                </li>
              );
            })}
          </ul>

          {activeTopic && (
            <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-stone">
              {activeTopic.blurb}
            </p>
          )}

          <p aria-live="polite" className="mt-6 text-sm text-stone">
            {filtered.length === tutorials.length
              ? `${tutorials.length} tutorials`
              : `${filtered.length} of ${tutorials.length} tutorials`}
          </p>
        </section>

        {filtered.length === 0 ? (
          <EmptyState
            title="No tutorials in this topic yet"
            body="We are still writing this section. In the meantime, the other topics have plenty to work through."
            action={{ label: 'See all tutorials', onClick: () => select('all') }}
          />
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tutorial, index) => (
              <TutorialCard key={tutorial.slug} tutorial={tutorial} priority={index < 3} />
            ))}
          </div>
        )}
      </div>

      <NewsletterSection />
    </>
  );
}
