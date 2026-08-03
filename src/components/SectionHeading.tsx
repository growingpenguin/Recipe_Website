import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from './icons';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  link,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  link?: { to: string; label: string };
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="text-4xl sm:text-[2.75rem] sm:leading-tight">{title}</h2>
        {intro && (
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-stone">{intro}</p>
        )}
      </div>
      {link && (
        <Link
          to={link.to}
          className="group inline-flex items-center gap-2 border-b border-beige-deep pb-1 text-sm text-charcoal-soft transition-colors duration-300 hover:border-brass hover:text-brass-deep"
        >
          {link.label}
          <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
