import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CloseIcon, SearchIcon, BookmarkIcon } from './icons';
import { navLinks } from '../lib/nav';
import { useSavedRecipes } from '../hooks/useSavedRecipes';
import { categories } from '../data/categories';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileNavigation({ open, onClose, onOpenSearch }: MobileNavigationProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const { count } = useSavedRecipes();

  // Close on route change so a tapped link never leaves the drawer open.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      // Keep Tab focus inside the drawer while it is open.
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-90 lg:hidden">
      {/* Decorative scrim. Escape and the labelled close button are the
          accessible ways out, so this is hidden from assistive technology
          rather than duplicating "Close menu" as a second control. */}
      <div
        aria-hidden="true"
        className="animate-fade absolute inset-0 bg-charcoal/35 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="animate-rise absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-cream shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-beige-deep px-6 py-5">
          <span className="font-display text-xl">
            Gather <span className="text-brass">&amp;</span> Graze
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-charcoal-soft transition-colors hover:bg-beige hover:text-charcoal"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Mobile" className="px-6 py-8">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="block border-b border-beige-deep/60 py-4 font-display text-2xl text-charcoal transition-colors duration-300 hover:text-brass-deep"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-beige-deep bg-ivory py-3 text-sm transition-colors hover:border-brass hover:text-brass-deep"
            >
              <SearchIcon className="h-4 w-4" />
              Search
            </button>
            <Link
              to="/saved"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-beige-deep bg-ivory py-3 text-sm transition-colors hover:border-brass hover:text-brass-deep"
            >
              <BookmarkIcon className="h-4 w-4" filled={count > 0} />
              Saved{count > 0 && ` (${count})`}
            </Link>
          </div>

          <div className="mt-10">
            <p className="eyebrow mb-4">Browse by category</p>
            <ul className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/recipes?category=${category.id}`}
                    className="inline-flex rounded-full border border-beige-deep px-3.5 py-2 text-xs text-charcoal-soft transition-colors hover:border-brass hover:text-brass-deep"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}
