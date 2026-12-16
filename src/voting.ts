export function calculateVoteScore(upvotes: number, downvotes: number): number {
  return upvotes - downvotes;
}

export function canVote(userEmail: string, votedEmails: string[]): boolean {
  return !votedEmails.includes(userEmail);
}
