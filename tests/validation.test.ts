import { describe, it, expect } from 'vitest';
import { createJargonSchema } from '../src/validation';

describe('createJargonSchema', () => {
  it('validates a valid jargon entry', () => {
    const result = createJargonSchema.safeParse({
      phrase: 'synergy',
      description: 'Working together',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a phrase shorter than 3 characters', () => {
    const result = createJargonSchema.safeParse({
      phrase: 'ab',
      description: 'Too short',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a phrase longer than 100 characters', () => {
    const longPhrase = 'a'.repeat(101);
    const result = createJargonSchema.safeParse({
      phrase: longPhrase,
      description: 'Too long',
    });
    expect(result.success).toBe(false);
  });

  it('rejects a description longer than 500 characters', () => {
    const longDescription = 'a'.repeat(501);
    const result = createJargonSchema.safeParse({
      phrase: 'valid phrase',
      description: longDescription,
    });
    expect(result.success).toBe(false);
  });

  it('allows empty string as description', () => {
    const result = createJargonSchema.safeParse({
      phrase: 'valid phrase',
      description: '',
    });
    expect(result.success).toBe(true);
  });

  it('allows undefined description', () => {
    const result = createJargonSchema.safeParse({
      phrase: 'valid phrase',
    });
    expect(result.success).toBe(true);
  });
});
