import React, { useState } from 'react';
import { action } from '@void/react';
import { CRINGE_LEVELS, formatAverage, levelFor } from '../src/rating';

interface Jargon {
  id: string;
  phrase: string;
  description: string | null;
  author: string;
  isMine: boolean;
  average: number | null;
  count: number;
  myRating: number | null;
}

interface Props {
  jargons: Jargon[];
}

const ACCENTS = [
  ['#ff006e', '#ff4757'],
  ['#00d4ff', '#0099ff'],
  ['#00ff88', '#00d4ff'],
  ['#ffbe0b', '#ff4757'],
  ['#a78bfa', '#ff006e'],
  ['#00ff88', '#ffbe0b'],
];

const css = `
  .jv-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2rem; }
  .jv-card {
    position: relative; overflow: hidden; padding: 1.5rem; border-radius: 16px;
    background: rgba(255,255,255,0.07); border: 2px solid var(--a1);
    backdrop-filter: blur(20px); transition: transform .3s ease, box-shadow .3s ease, background .3s ease;
  }
  .jv-card:hover { background: rgba(255,255,255,0.12); transform: translateY(-6px); box-shadow: 0 20px 60px color-mix(in srgb, var(--a1) 35%, transparent); }
  .jv-card::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 4px; background: linear-gradient(90deg, var(--a1), var(--a2)); }
  .jv-grad { background: linear-gradient(135deg, var(--a1), var(--a2)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .jv-meter { display: flex; gap: .5rem; }
  .jv-level {
    flex: 1; font-size: 1.6rem; padding: .45rem 0; border-radius: 12px; cursor: pointer;
    background: rgba(255,255,255,0.06); border: 2px solid rgba(255,255,255,0.12);
    filter: grayscale(.7); opacity: .75; transition: all .15s ease;
  }
  .jv-level:hover:not(:disabled) { filter: none; opacity: 1; transform: translateY(-3px) scale(1.12); border-color: var(--a1); }
  .jv-level.lit { filter: none; opacity: 1; }
  .jv-level.mine { border-color: var(--a1); background: color-mix(in srgb, var(--a1) 25%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--a1) 60%, transparent); transform: scale(1.08); }
  .jv-level:disabled { cursor: wait; }
  .jv-btn {
    flex: 1; padding: .6rem; border-radius: 8px; font-weight: 700; font-size: .9rem; text-align: center;
    text-decoration: none; cursor: pointer; background: transparent; font-family: inherit; transition: all .2s ease;
  }
  .jv-edit { color: #ffc864; border: 2px solid rgba(255,200,100,.4); }
  .jv-edit:hover { background: rgba(255,200,100,.2); box-shadow: 0 0 20px rgba(255,200,100,.3); }
  .jv-del { color: #ff006e; border: 2px solid rgba(255,0,110,.4); }
  .jv-del:hover { background: rgba(255,0,110,.2); box-shadow: 0 0 20px rgba(255,0,110,.3); }
`;

export default function IndexPage({ jargons }: Props) {
  const [pending, setPending] = useState<string | null>(null);
  const [hover, setHover] = useState<{ id: string; value: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run(id: string, call: () => Promise<{ ok: boolean; error?: { message: string } }>) {
    setPending(id);
    setError(null);
    try {
      const result = await call();
      if (!result.ok) setError(result.error?.message ?? 'Something went wrong.');
    } finally {
      setPending(null);
    }
  }

  const rate = (jargonId: string, rating: number) =>
    run(jargonId, () => action('/?rate', { data: { jargonId, rating } }));

  const remove = (jargonId: string) => {
    if (!confirm('Delete this phrase? This cannot be undone.')) return;
    run(jargonId, () => action('/?delete', { data: { jargonId } }));
  };

  if (jargons.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <style>{css}</style>
        <p className="jv-grad" style={{ ['--a1' as string]: '#00d4ff', ['--a2' as string]: '#ffbe0b', fontSize: '1.5rem', fontWeight: 700 }}>
          🎪 No jargon yet! Be the first to roast some corporate speak!
        </p>
      </div>
    );
  }

  return (
    <div>
      <style>{css}</style>

      {error && (
        <div role="alert" style={{ padding: '1rem', marginBottom: '1.5rem', borderRadius: 12, border: '2px solid #ff006e', background: 'rgba(255,0,110,.15)', color: '#ff6fa8', fontWeight: 600 }}>
          {error}
        </div>
      )}

      <div className="jv-grid">
        {jargons.map((item, idx) => {
          const [a1, a2] = ACCENTS[idx % ACCENTS.length];
          const shown = hover?.id === item.id ? hover.value : item.myRating;
          const overall = item.average === null ? null : levelFor(item.average);
          const hint = shown ? CRINGE_LEVELS[shown - 1] : null;

          return (
            <div key={item.id} className="jv-card" style={{ ['--a1' as string]: a1, ['--a2' as string]: a2 }}>
              <h3 className="jv-grad" style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 .5rem' }}>{item.phrase}</h3>
              {item.description && (
                <p style={{ fontSize: '.95rem', color: '#c0c0d0', margin: '0 0 1rem', lineHeight: 1.6, fontStyle: 'italic' }}>
                  "{item.description}"
                </p>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1rem 0', padding: '1rem 0', borderTop: '1px solid rgba(255,255,255,.1)', borderBottom: '1px solid rgba(255,255,255,.1)' }}>
                <div style={{ fontSize: '2.6rem', lineHeight: 1, filter: overall ? `drop-shadow(0 0 12px ${a1})` : 'grayscale(1)', opacity: overall ? 1 : 0.4 }}>
                  {overall?.emoji ?? '😶'}
                </div>
                <div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 900 }}>
                    <span className="jv-grad">{formatAverage(item.average)}</span>
                    <span style={{ fontSize: '.9rem', color: '#808090', fontWeight: 600 }}> / 5 {overall ? `· ${overall.label}` : ''}</span>
                  </div>
                  <div style={{ fontSize: '.85rem', color: '#a0a0b0' }}>
                    {item.count === 0 ? 'Nobody has rated this yet' : `from ${item.count} ${item.count === 1 ? 'person' : 'people'}`}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '.85rem', fontWeight: 700, color: '#c0c0d0', marginBottom: '.5rem', minHeight: '1.2em' }}>
                {hint ? (
                  <>
                    {hover?.id === item.id ? 'Rate it' : 'Your rating'}: <span style={{ color: a1 }}>{hint.emoji} {hint.label}</span>
                  </>
                ) : (
                  'How cringe is it? Pick a level:'
                )}
              </div>
              <div className="jv-meter" onMouseLeave={() => setHover(null)}>
                {CRINGE_LEVELS.map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    title={`${level.value} · ${level.label}`}
                    aria-label={`Rate ${level.value} of 5, ${level.label}`}
                    aria-pressed={item.myRating === level.value}
                    disabled={pending === item.id}
                    className={['jv-level', shown !== null && level.value <= shown ? 'lit' : '', item.myRating === level.value ? 'mine' : ''].join(' ')}
                    onMouseEnter={() => setHover({ id: item.id, value: level.value })}
                    onClick={() => rate(item.id, level.value)}
                  >
                    {level.emoji}
                  </button>
                ))}
              </div>

              <div style={{ marginTop: '1rem', fontSize: '.8rem', color: '#808090' }}>
                🏆 added by <span style={{ color: a1, fontWeight: 700 }}>{item.author}</span>
                {item.isMine && <span style={{ color: '#808090' }}> (you)</span>}
              </div>

              {item.isMine && (
                <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
                  <a className="jv-btn jv-edit" href={`/edit/${item.id}`}>✏️ Edit</a>
                  <button type="button" className="jv-btn jv-del" disabled={pending === item.id} onClick={() => remove(item.id)}>
                    🗑️ Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
