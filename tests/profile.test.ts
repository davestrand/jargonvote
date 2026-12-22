import { describe, expect, it } from 'vitest';
import { cleanName, displayNameFor, nameKey, profileSchema, shortEmail } from '../src/profile';

const parse = (displayName: string) => profileSchema.safeParse({ displayName });

describe('display name rules', () => {
  it('cleans whitespace before validating', () => {
    expect(cleanName('  Dave   L. ')).toBe('Dave L.');
    expect(parse('  Dave   L. ').data?.displayName).toBe('Dave L.');
  });

  it('treats blank as "use my short email"', () => {
    expect(parse('').data?.displayName).toBe('');
    expect(parse('    ').data?.displayName).toBe('');
  });

  it('enforces 2 to 40 characters', () => {
    expect(parse('D').success).toBe(false);
    expect(parse('Do').success).toBe(true);
    expect(parse('a'.repeat(40)).success).toBe(true);
    expect(parse('a'.repeat(41)).success).toBe(false);
  });

  it('allows letters in any language, numbers and . \' - _', () => {
    for (const ok of ["O'Brien", 'José Núñez', 'jargon_hater-99', 'Dr. Synergy']) {
      expect(parse(ok).success, ok).toBe(true);
    }
  });

  it('rejects markup, links and symbols', () => {
    for (const bad of ['<b>me</b>', 'http://x.co', 'me@asu.edu', 'boss 💀']) {
      expect(parse(bad).success, bad).toBe(false);
    }
  });

  it('compares names without case or extra spaces', () => {
    expect(nameKey('Dave  L.')).toBe(nameKey(' dave l. '));
    expect(nameKey('Dave')).not.toBe(nameKey('Dave L.'));
  });
});

describe('shown name', () => {
  it('falls back to the part of the email before the @', () => {
    expect(shortEmail('dlevy4@asu.edu')).toBe('dlevy4');
    expect(displayNameFor('dlevy4@asu.edu', null)).toBe('dlevy4');
    expect(displayNameFor('dlevy4@asu.edu', '')).toBe('dlevy4');
  });

  it('uses the display name when set', () => {
    expect(displayNameFor('dlevy4@asu.edu', 'Dave L.')).toBe('Dave L.');
  });
});
