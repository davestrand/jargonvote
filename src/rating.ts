import { z } from 'zod';

/** The five Cringe Meter levels, from mild (1) to unbearable (5). */
export const CRINGE_LEVELS = [
  { value: 1, emoji: '🙂', label: 'Mild' },
  { value: 2, emoji: '😬', label: 'Awkward' },
  { value: 3, emoji: '😣', label: 'Painful' },
  { value: 4, emoji: '🤢', label: 'Nauseating' },
  { value: 5, emoji: '💀', label: 'Unbearable' },
] as const;

export type CringeValue = (typeof CRINGE_LEVELS)[number]['value'];

export const rateSchema = z.object({
  jargonId: z.string().min(1),
  rating: z.number().int().min(1, 'Rating must be 1 to 5').max(5, 'Rating must be 1 to 5'),
});

export interface RatingSummary {
  average: number | null;
  count: number;
}

/** The level whose emoji and label best describe an average rating. */
export function levelFor(average: number) {
  const index = Math.min(4, Math.max(0, Math.round(average) - 1));
  return CRINGE_LEVELS[index];
}

/** An average rounded to one decimal, e.g. 4.2; "–" when nobody has rated. */
export function formatAverage(average: number | null): string {
  return average === null ? '–' : average.toFixed(1);
}

/**
 * Rank the most cringe first: highest average, then most ratings,
 * then newest. Unrated phrases go last.
 */
export function compareByCringe(
  a: RatingSummary & { createdAt: string },
  b: RatingSummary & { createdAt: string },
): number {
  if (a.average === null || b.average === null) {
    if (a.average !== b.average) return a.average === null ? 1 : -1;
  } else if (a.average !== b.average) {
    return b.average - a.average;
  }
  if (a.count !== b.count) return b.count - a.count;
  return b.createdAt.localeCompare(a.createdAt);
}
