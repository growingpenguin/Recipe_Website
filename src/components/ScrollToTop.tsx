import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restores the scroll position to the top on navigation, but not when only the
 * query string changes — filtering a list should leave you where you are.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}
