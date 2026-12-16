import { describe, it, expect } from 'vitest';
import { calculateVoteScore, canVote } from '../src/voting';

describe('calculateVoteScore', () => {
  it('calculates score as upvotes minus downvotes', () => {
    expect(calculateVoteScore(10, 3)).toBe(7);
  });

  it('returns negative score when downvotes exceed upvotes', () => {
    expect(calculateVoteScore(2, 5)).toBe(-3);
  });

  it('returns zero when votes are equal', () => {
    expect(calculateVoteScore(5, 5)).toBe(0);
  });

  it('handles zero votes', () => {
    expect(calculateVoteScore(0, 0)).toBe(0);
  });
});

describe('canVote', () => {
  it('returns true when user has not voted', () => {
    const votedEmails = ['alice@asu.edu', 'bob@asu.edu'];
    expect(canVote('carol@asu.edu', votedEmails)).toBe(true);
  });

  it('returns false when user has already voted', () => {
    const votedEmails = ['alice@asu.edu', 'bob@asu.edu'];
    expect(canVote('alice@asu.edu', votedEmails)).toBe(false);
  });

  it('returns true when no votes exist', () => {
    expect(canVote('alice@asu.edu', [])).toBe(true);
  });
});
