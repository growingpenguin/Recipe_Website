import type { Difficulty } from '../types';

/** 95 -> "1 hr 35 min", 40 -> "40 min" */
export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const difficultyStyles: Record<Difficulty, string> = {
  Easy: 'bg-olive/10 text-olive-deep',
  Intermediate: 'bg-brass/15 text-brass-deep',
  Advanced: 'bg-charcoal/10 text-charcoal',
};
