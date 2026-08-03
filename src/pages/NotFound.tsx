import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

interface NotFoundProps {
  title?: string;
  body?: string;
  actionLabel?: string;
  actionTo?: string;
}

export function NotFound({
  title = 'That page is not on the menu',
  body = 'The link may be out of date, or the page may have moved. Everything else is still where you left it.',
  actionLabel = 'Back to the recipes',
  actionTo = '/recipes',
}: NotFoundProps) {
  usePageTitle(title);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-32 text-center sm:px-8">
      <p className="eyebrow mb-6">Error 404</p>
      <h1 className="mb-5 text-4xl leading-tight sm:text-5xl">{title}</h1>
      <p className="mb-10 text-lg leading-relaxed text-charcoal-soft">{body}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to={actionTo}
          className="inline-flex items-center rounded-full bg-charcoal px-7 py-3.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-brass-deep"
        >
          {actionLabel}
        </Link>
        <Link
          to="/"
          className="inline-flex items-center rounded-full border border-beige-deep bg-ivory px-7 py-3.5 text-sm font-medium text-charcoal transition-all duration-300 hover:border-brass hover:text-brass-deep"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
