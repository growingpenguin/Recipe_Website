import { recipes } from '../data/recipes';
import { tutorials } from '../data/tutorials';
import type { Recipe, Tutorial } from '../types';

export type SearchResult =
  | { kind: 'recipe'; item: Recipe }
  | { kind: 'tutorial'; item: Tutorial };

function score(haystack: string[], needle: string): number {
  const q = needle.toLowerCase().trim();
  if (!q) return 0;
  let best = 0;
  for (const [index, field] of haystack.entries()) {
    const value = field.toLowerCase();
    if (!value.includes(q)) continue;
    // Earlier fields (title, then description) are weighted more heavily, and
    // a prefix match beats a match buried mid-string.
    const weight = haystack.length - index;
    best = Math.max(best, value.startsWith(q) ? weight * 2 : weight);
  }
  return best;
}

export function search(query: string, limit = 8): SearchResult[] {
  const q = query.trim();
  if (q.length < 2) return [];

  const scored: { result: SearchResult; score: number }[] = [];

  for (const item of recipes) {
    const s = score([item.title, item.description, item.category, ...item.tags], q);
    if (s > 0) scored.push({ result: { kind: 'recipe', item }, score: s });
  }

  for (const item of tutorials) {
    const s = score([item.title, item.overview, item.topic], q);
    if (s > 0) scored.push({ result: { kind: 'tutorial', item }, score: s });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.result);
}
