import React, { useState } from 'react';
import { useRouter } from '@void/react';
import { useRunner } from '../src/client';
import { calculateVoteScore } from '../src/voting';

interface Jargon {
  id: string;
  phrase: string;
  description?: string;
  createdBy: string;
  upvotes: number;
  downvotes: number;
}

interface Props {
  jargons: Jargon[];
  userEmail: string;
  userVotes: { [key: string]: 'up' | 'down' | null };
}

export default function IndexPage({ jargons, userEmail, userVotes }: Props) {
  const router = useRouter();
  const runner = useRunner();
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});

  const handleVote = async (jargonId: string, voteType: 'up' | 'down') => {
    setLoading({ ...loading, [jargonId]: true });
    try {
      const result = await runner.run(async () => {
        const res = await fetch('/index?vote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jargonId, voteType }),
        });
        if (!res.ok) {
          return { ok: false, error: { message: await res.text() } };
        }
        return { ok: true };
      });
      if (result) {
        await router.refresh();
      }
    } finally {
      setLoading({ ...loading, [jargonId]: false });
    }
  };

  const sortedJargons = [...jargons].sort((a, b) => {
    const scoreA = calculateVoteScore(a.upvotes, a.downvotes);
    const scoreB = calculateVoteScore(b.upvotes, b.downvotes);
    return scoreB - scoreA;
  });

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <a href="/add" style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Add New Jargon
        </a>
      </div>

      {sortedJargons.length === 0 ? (
        <p>No jargon entries yet. <a href="/add">Create the first one!</a></p>
      ) : (
        <div>
          {sortedJargons.map((item) => (
            <div key={item.id} style={{ padding: '1rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px' }}>
              <h3>{item.phrase}</h3>
              {item.description && <p>{item.description}</p>}
              <small>
                Added by {item.createdBy} | Score: {calculateVoteScore(item.upvotes, item.downvotes)}
              </small>
              <div style={{ marginTop: '0.5rem' }}>
                <button
                  onClick={() => handleVote(item.id, 'up')}
                  disabled={loading[item.id] || userVotes[item.id] !== null}
                  style={{
                    marginRight: '0.5rem',
                    padding: '0.25rem 0.75rem',
                    backgroundColor: userVotes[item.id] === 'up' ? '#28a745' : '#e9ecef',
                    color: userVotes[item.id] === 'up' ? 'white' : 'black',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  👍 {item.upvotes}
                </button>
                <button
                  onClick={() => handleVote(item.id, 'down')}
                  disabled={loading[item.id] || userVotes[item.id] !== null}
                  style={{
                    padding: '0.25rem 0.75rem',
                    backgroundColor: userVotes[item.id] === 'down' ? '#dc3545' : '#e9ecef',
                    color: userVotes[item.id] === 'down' ? 'white' : 'black',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  👎 {item.downvotes}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
