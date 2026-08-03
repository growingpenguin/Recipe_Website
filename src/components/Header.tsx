import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SearchIcon, BookmarkIcon, MenuIcon } from './icons';
import { MobileNavigation } from './MobileNavigation';
import { SearchModal } from './SearchModal';
import { useSavedRecipes } from '../hooks/useSavedRecipes';
import { navLinks } from '../lib/nav';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count } = useSavedRecipes();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cmd/Ctrl-K opens search from anywhere, as in any editorial site worth using.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ease-[var(--ease-editorial)] ${
          scrolled
            ? 'border-b border-beige-deep bg-cream/90 backdrop-blur-md'
            : 'border-b border-transparent bg-cream'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="group shrink-0"
            aria-label="Gather and Graze, home"
          >
            <span className="block font-display text-xl leading-none tracking-tight sm:text-2xl">
              Gather <span className="text-brass">&amp;</span> Graze
            </span>
            <span className="mt-1 hidden text-[0.625rem] tracking-[0.24em] text-stone uppercase sm:block">
              Cooking, considered
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `relative py-1 text-sm tracking-wide transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-brass after:transition-all after:duration-300 ${
                        isActive
                          ? 'text-charcoal after:w-full'
                          : 'text-charcoal-soft after:w-0 hover:text-charcoal hover:after:w-full'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2.5 text-charcoal-soft transition-colors duration-300 hover:bg-beige hover:text-charcoal"
              aria-label="Search recipes and tutorials"
            >
              <SearchIcon />
            </button>

            <Link
              to="/saved"
              className="relative rounded-full p-2.5 text-charcoal-soft transition-colors duration-300 hover:bg-beige hover:text-charcoal"
              aria-label={`Saved recipes${count > 0 ? `, ${count} saved` : ''}`}
            >
              <BookmarkIcon filled={count > 0} />
              {count > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brass px-1 text-[0.5625rem] font-semibold text-ivory tabular-nums">
                  {count}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="rounded-full p-2.5 text-charcoal-soft transition-colors duration-300 hover:bg-beige hover:text-charcoal lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenSearch={() => {
          setMenuOpen(false);
          setSearchOpen(true);
        }}
      />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
