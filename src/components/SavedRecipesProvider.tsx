import { useCallback, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SavedRecipesContext, SAVED_STORAGE_KEY } from '../hooks/useSavedRecipes';

export function SavedRecipesProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useLocalStorage<string[]>(SAVED_STORAGE_KEY, []);

  // Guard against a hand-edited or legacy stored value of the wrong shape.
  const list = useMemo(
    () => (Array.isArray(saved) ? saved.filter((s): s is string => typeof s === 'string') : []),
    [saved],
  );

  const isSaved = useCallback((slug: string) => list.includes(slug), [list]);

  const toggle = useCallback(
    (slug: string) => {
      setSaved((current) => {
        const safe = Array.isArray(current) ? current : [];
        return safe.includes(slug) ? safe.filter((s) => s !== slug) : [slug, ...safe];
      });
    },
    [setSaved],
  );

  const clear = useCallback(() => setSaved([]), [setSaved]);

  const value = useMemo(
    () => ({ saved: list, isSaved, toggle, clear, count: list.length }),
    [list, isSaved, toggle, clear],
  );

  return <SavedRecipesContext value={value}>{children}</SavedRecipesContext>;
}
