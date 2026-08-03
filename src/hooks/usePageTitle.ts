import { useEffect } from 'react';

const BASE = 'Gather & Graze';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title.startsWith(BASE) ? title : `${title} — ${BASE}`;
  }, [title]);
}
