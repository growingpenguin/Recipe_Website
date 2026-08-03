import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { search, type SearchResult } from '../lib/search';
import { SearchIcon, CloseIcon, ClockIcon } from './icons';
import { formatMinutes } from '../lib/format';
import { totalMinutes } from '../data/recipes';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

function resultPath(result: SearchResult) {
  return result.kind === 'recipe'
    ? `/recipes/${result.item.slug}`
    : `/tutorials/${result.item.slug}`;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => search(query), [query]);
  const showEmpty = query.trim().length >= 2 && results.length === 0;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    // Delay so the input exists and the browser honours the focus call.
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [open]);

  if (!open) return null;

  // Every exit route runs through here, so the query is always reset for the
  // next opening without needing an effect to watch `open`.
  function close() {
    setQuery('');
    setActive(0);
    onClose();
  }

  function go(result: SearchResult) {
    navigate(resultPath(result));
    close();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (results.length === 0 ? 0 : (i + 1) % results.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (results.length === 0 ? 0 : (i - 1 + results.length) % results.length));
    } else if (event.key === 'Enter') {
      const chosen = results[active];
      if (chosen) {
        event.preventDefault();
        go(chosen);
      }
    }
  }

  return (
    <div className="fixed inset-0 z-100 flex items-start justify-center px-4 pt-[12vh] sm:px-6">
      {/* Decorative scrim — see MobileNavigation for the reasoning. */}
      <div
        aria-hidden="true"
        className="animate-fade absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
        onClick={close}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        onKeyDown={onKeyDown}
        className="animate-rise relative w-full max-w-2xl overflow-hidden rounded-sm border border-beige-deep bg-ivory shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-beige-deep px-5">
          <SearchIcon className="h-5 w-5 shrink-0 text-stone" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Search recipes and tutorials…"
            className="flex-1 bg-transparent py-5 text-base text-charcoal outline-none placeholder:text-stone/70"
            aria-label="Search recipes and tutorials"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
          />
          <button
            type="button"
            onClick={close}
            className="rounded-full p-2 text-stone transition-colors hover:bg-beige hover:text-charcoal"
            aria-label="Close search"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto">
          {query.trim().length < 2 && (
            <p className="px-5 py-10 text-center text-sm text-stone">
              Try “risotto”, “pasta”, “quick” or “chocolate”.
            </p>
          )}

          {showEmpty && (
            <div className="px-5 py-12 text-center">
              <p className="mb-1 font-display text-xl">Nothing matched “{query.trim()}”</p>
              <p className="text-sm text-stone">
                Check the spelling, or browse the full collection instead.
              </p>
            </div>
          )}

          {results.length > 0 && (
            <ul id="search-results" role="listbox" aria-label="Search results" className="py-2">
              {results.map((result, index) => (
                <li key={`${result.kind}-${result.item.slug}`} role="option" aria-selected={index === active}>
                  <button
                    type="button"
                    onClick={() => go(result)}
                    onMouseEnter={() => setActive(index)}
                    className={`flex w-full items-center gap-3 px-5 py-3 text-left transition-colors ${
                      index === active ? 'bg-beige/70' : ''
                    }`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-charcoal">
                        {result.item.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-stone">
                        {result.kind === 'recipe'
                          ? result.item.description
                          : result.item.overview}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1 text-[0.6875rem] text-stone">
                      <ClockIcon className="h-3.5 w-3.5" />
                      {result.kind === 'recipe'
                        ? formatMinutes(totalMinutes(result.item))
                        : formatMinutes(result.item.learnMinutes)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hidden items-center gap-4 border-t border-beige-deep px-5 py-3 text-[0.6875rem] text-stone sm:flex">
          <span>
            <kbd className="rounded border border-beige-deep bg-cream px-1.5 py-0.5">↑</kbd>{' '}
            <kbd className="rounded border border-beige-deep bg-cream px-1.5 py-0.5">↓</kbd> to
            navigate
          </span>
          <span>
            <kbd className="rounded border border-beige-deep bg-cream px-1.5 py-0.5">↵</kbd> to open
          </span>
          <span>
            <kbd className="rounded border border-beige-deep bg-cream px-1.5 py-0.5">esc</kbd> to
            close
          </span>
        </div>
      </div>
    </div>
  );
}
