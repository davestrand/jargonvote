import { describe, expect, it } from 'vitest';
import { compareByCringe, formatAverage, levelFor, rateSchema } from '../src/rating';

describe('rateSchema', () => {
  it('accepts whole ratings from 1 to 5', () => {
    for (const rating of [1, 2, 3, 4, 5]) {
      expect(rateSchema.safeParse({ jargonId: 'j1', rating }).success).toBe(true);
    }
  });

  it('rejects ratings outside 1 to 5 or with fractions', () => {
    for (const rating of [0, 6, 2.5, -1]) {
      expect(rateSchema.safeParse({ jargonId: 'j1', rating }).success).toBe(false);
    }
  });

  it('requires a jargon id', () => {
    expect(rateSchema.safeParse({ jargonId: '', rating: 3 }).success).toBe(false);
  });
});

describe('levelFor', () => {
  it('rounds the average to the nearest level', () => {
    expect(levelFor(4.2).emoji).toBe('🤢');
    expect(levelFor(4.5).emoji).toBe('💀');
    expect(levelFor(1).label).toBe('Mild');
  });

  it('clamps out-of-range averages', () => {
    expect(levelFor(0).value).toBe(1);
    expect(levelFor(9).value).toBe(5);
  });
});

describe('formatAverage', () => {
  it('shows one decimal, or a dash when unrated', () => {
    expect(formatAverage(4.1666)).toBe('4.2');
    expect(formatAverage(5)).toBe('5.0');
    expect(formatAverage(null)).toBe('–');
  });
});

describe('compareByCringe', () => {
  const item = (average: number | null, count: number, createdAt = '2026-01-01') => ({ average, count, createdAt });

  it('puts the highest average first', () => {
    const sorted = [item(2, 5), item(4.5, 1), item(3, 9)].sort(compareByCringe);
    expect(sorted.map((x) => x.average)).toEqual([4.5, 3, 2]);
  });

  it('breaks ties by number of ratings, then newest', () => {
    const sorted = [item(4, 2, '2026-01-01'), item(4, 7), item(4, 2, '2026-03-01')].sort(compareByCringe);
    expect(sorted.map((x) => [x.count, x.createdAt])).toEqual([
      [7, '2026-01-01'],
      [2, '2026-03-01'],
      [2, '2026-01-01'],
    ]);
  });

  it('puts unrated phrases last', () => {
    const sorted = [item(null, 0), item(1, 1)].sort(compareByCringe);
    expect(sorted.map((x) => x.average)).toEqual([1, null]);
  });
});
