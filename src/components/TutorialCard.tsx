import { Link } from 'react-router-dom';
import type { Tutorial } from '../types';
import { SmartImage } from './SmartImage';
import { DifficultyBadge, Pill } from './primitives';
import { ClockIcon } from './icons';
import { formatMinutes } from '../lib/format';
import { topicById } from '../data/categories';

export function TutorialCard({
  tutorial,
  priority = false,
}: {
  tutorial: Tutorial;
  priority?: boolean;
}) {
  const topic = topicById.get(tutorial.topic);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-beige-deep/70 bg-ivory transition-all duration-500 ease-[var(--ease-editorial)] hover:-translate-y-1 hover:border-beige-deep hover:shadow-[0_18px_40px_-24px_rgba(44,42,38,0.35)]">
      <SmartImage
        src={tutorial.image}
        alt={tutorial.imageAlt}
        fallbackLabel={tutorial.title}
        priority={priority}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-16/10 w-full transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
      />

      <div className="flex flex-1 flex-col p-6">
        {topic && <p className="eyebrow mb-3">{topic.name}</p>}

        <h3 className="mb-2 text-xl leading-snug">
          <Link
            to={`/tutorials/${tutorial.slug}`}
            className="transition-colors duration-300 before:absolute before:inset-0 before:content-[''] hover:text-brass-deep"
          >
            {tutorial.title}
          </Link>
        </h3>

        <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-stone">
          {tutorial.overview}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2">
          <DifficultyBadge level={tutorial.skillLevel} />
          <Pill tone="neutral">
            <ClockIcon className="mr-1 h-3.5 w-3.5" />
            {formatMinutes(tutorial.learnMinutes)} to learn
          </Pill>
        </div>
      </div>
    </article>
  );
}
