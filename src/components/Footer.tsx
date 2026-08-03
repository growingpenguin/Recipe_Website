import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { topics } from '../data/categories';
import { InstagramIcon, YouTubeIcon, PinterestIcon } from './icons';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { label: 'YouTube', href: 'https://youtube.com', Icon: YouTubeIcon },
  { label: 'Pinterest', href: 'https://pinterest.com', Icon: PinterestIcon },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-beige-deep bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-8">
            <Link to="/" className="font-display text-2xl">
              Gather <span className="text-brass">&amp;</span> Graze
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
              An editorial cooking journal. Considered recipes, technique-led tutorials, and a
              standing belief that good ingredients need very little help.
            </p>
            <ul className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex rounded-full border border-beige-deep p-2.5 text-charcoal-soft transition-colors duration-300 hover:border-brass hover:text-brass-deep"
                    aria-label={`${label} (opens in a new tab)`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Recipe categories">
            <h2 className="eyebrow mb-5">Recipes</h2>
            <ul className="space-y-3">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/recipes?category=${category.id}`}
                    className="text-sm text-charcoal-soft transition-colors duration-300 hover:text-brass-deep"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Tutorial topics">
            <h2 className="eyebrow mb-5">Tutorials</h2>
            <ul className="space-y-3">
              {topics.slice(0, 6).map((topic) => (
                <li key={topic.id}>
                  <Link
                    to={`/tutorials?topic=${topic.id}`}
                    className="text-sm text-charcoal-soft transition-colors duration-300 hover:text-brass-deep"
                  >
                    {topic.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site">
            <h2 className="eyebrow mb-5">The journal</h2>
            <ul className="space-y-3">
              {[
                { to: '/about', label: 'About' },
                { to: '/contact', label: 'Contact' },
                { to: '/saved', label: 'Saved recipes' },
                { to: '/recipes', label: 'All recipes' },
                { to: '/tutorials', label: 'All tutorials' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-charcoal-soft transition-colors duration-300 hover:text-brass-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-beige-deep pt-8 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gather &amp; Graze. All recipes are our own.</p>
          <p>
            Sample editorial content — a demonstration project, not a commercial publication.
          </p>
        </div>
      </div>
    </footer>
  );
}
