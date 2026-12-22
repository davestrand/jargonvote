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
  /** Already ranked, most cringe first (see compareByCringe). */
  jargons: Jargon[];
}

/** Row accent by cringe level: cool for Mild, hot for Unbearable, grey when unrated. */
const LEVEL_COLORS: Record<number, [string, string]> = {
  1: ['#00ff88', '#00d4ff'],
  2: ['#00d4ff', '#a78bfa'],
  3: ['#ffbe0b', '#ff8c42'],
  4: ['#ff8c42', '#ff4757'],
  5: ['#ff006e', '#ff4757'],
};
const UNRATED: [string, string] = ['#6b6b80', '#9090a8'];

const css = `
  .jv-board { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .9rem; }
  .jv-head, .jv-row {
    display: grid; align-items: center; gap: 1.25rem;
    grid-template-columns: 4.5rem minmax(0, 1fr) 12rem 15.5rem 6rem;
  }
  .jv-head {
    padding: 0 1.25rem .25rem; font-size: .75rem; font-weight: 800; letter-spacing: .12em;
    text-transform: uppercase; color: #8a8aa0;
  }
  .jv-row {
    position: relative; overflow: hidden; padding: 1rem 1.25rem; border-radius: 14px;
    background: rgba(255,255,255,0.06); border: 1px solid color-mix(in srgb, var(--a1) 45%, transparent);
    backdrop-filter: blur(20px); transition: background .2s ease, box-shadow .2s ease, transform .2s ease;
  }
  .jv-row::before { content: ''; position: absolute; inset: 0 auto 0 0; width: 5px; background: linear-gradient(180deg, var(--a1), var(--a2)); }
  .jv-row:hover { background: rgba(255,255,255,0.1); transform: translateX(4px); box-shadow: 0 10px 40px color-mix(in srgb, var(--a1) 25%, transparent); }
  .jv-row.top { border-width: 2px; background: color-mix(in srgb, var(--a1) 10%, rgba(255,255,255,0.06)); }

  .jv-rank { font-size: 1.9rem; font-weight: 900; text-align: center; line-height: 1; }
  .jv-rank small { display: block; font-size: .65rem; letter-spacing: .1em; color: #8a8aa0; margin-top: .3rem; }
  .jv-grad { background: linear-gradient(135deg, var(--a1), var(--a2)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

  .jv-phrase { font-size: 1.2rem; font-weight: 800; margin: 0; color: #f0f0f8; overflow-wrap: anywhere; }
  .jv-desc { margin: .25rem 0 0; font-size: .9rem; color: #b0b0c4; font-style: italic; line-height: 1.45; overflow-wrap: anywhere; }
  .jv-by { margin-top: .35rem; font-size: .78rem; color: #8a8aa0; }

  .jv-score { display: flex; align-items: center; gap: .7rem; }
  .jv-score-emoji { font-size: 2.1rem; line-height: 1; }
  .jv-score-num { font-size: 1.35rem; font-weight: 900; line-height: 1.1; }
  .jv-score-sub { font-size: .75rem; color: #a0a0b4; }

  .jv-meter { display: flex; gap: .3rem; }
  .jv-level {
    flex: 1; font-size: 1.3rem; padding: .3rem 0; border-radius: 10px; cursor: pointer;
    background: rgba(255,255,255,0.06); border: 2px solid rgba(255,255,255,0.12);
    filter: grayscale(.7); opacity: .7; transition: all .15s ease;
  }
  .jv-level:hover:not(:disabled) { filter: none; opacity: 1; transform: translateY(-2px) scale(1.12); border-color: var(--l1); }
  .jv-level.lit { filter: none; opacity: 1; }
  .jv-level.mine { border-color: var(--l1); background: color-mix(in srgb, var(--l1) 25%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--l1) 60%, transparent); }
  .jv-level:disabled { cursor: wait; }
  .jv-hint { font-size: .72rem; font-weight: 700; color: #a0a0b4; margin-top: .35rem; min-height: 1.1em; }

  .jv-actions { display: flex; gap: .4rem; justify-content: flex-end; }
  .jv-icon {
    width: 2.4rem; height: 2.4rem; display: grid; place-items: center; border-radius: 10px; font-size: 1rem;
    text-decoration: none; cursor: pointer; background: transparent; font-family: inherit; transition: all .2s ease;
  }
  .jv-edit { border: 2px solid rgba(255,200,100,.45); }
  .jv-edit:hover { background: rgba(255,200,100,.2); box-shadow: 0 0 16px rgba(255,200,100,.35); }
  .jv-del { border: 2px solid rgba(255,0,110,.45); }
  .jv-del:hover { background: rgba(255,0,110,.2); box-shadow: 0 0 16px rgba(255,0,110,.35); }

  @media (max-width: 860px) {
    .jv-head { display: none; }
    .jv-row { grid-template-columns: 3.25rem minmax(0, 1fr) auto; grid-template-areas: "rank text actions" "rank score score" "rank meter meter"; gap: .75rem 1rem; }
    .jv-rank { grid-area: rank; align-self: start; font-size: 1.5rem; }
    .jv-text { grid-area: text; }
    .jv-score { grid-area: score; }
    .jv-rate { grid-area: meter; }
    .jv-actions { grid-area: actions; align-self: start; }
  }
`;

const vars = (pair: [string, string]) => ({ ['--a1' as string]: pair[0], ['--a2' as string]: pair[1] }) as React.CSSProperties;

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
        <p className="jv-grad" style={{ ...vars(['#00d4ff', '#ffbe0b']), fontSize: '1.5rem', fontWeight: 700 }}>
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

      <div className="jv-head" aria-hidden="true">
        <span style={{ textAlign: 'center' }}>Rank</span>
        <span>Phrase</span>
        <span>Cringe</span>
        <span>Your rating</span>
        <span />
      </div>

      <ol className="jv-board" aria-label="Jargon ranked from most to least cringe">
        {jargons.map((item, idx) => {
          const overall = item.average === null ? null : levelFor(item.average);
          const accent = overall ? LEVEL_COLORS[overall.value] : UNRATED;
          const previewing = hover?.id === item.id;
          const shown = previewing ? hover.value : item.myRating;
          const hint = shown ? CRINGE_LEVELS[shown - 1] : null;
          const hintColor = shown ? LEVEL_COLORS[shown][0] : undefined;

          return (
            <li key={item.id} className={`jv-row${idx < 3 && overall ? ' top' : ''}`} style={vars(accent)}>
              <div className="jv-rank">
                {overall ? <span className="jv-grad">#{idx + 1}</span> : <span style={{ color: '#6b6b80' }}>–</span>}
                {idx === 0 && overall && <small>🏆 WORST</small>}
              </div>

              <div className="jv-text">
                <h3 className="jv-phrase">{item.phrase}</h3>
                {item.description && <p className="jv-desc">"{item.description}"</p>}
                <div className="jv-by">
                  added by <strong style={{ color: accent[0] }}>{item.author}</strong>
                  {item.isMine && ' (you)'}
                </div>
              </div>

              <div className="jv-score" aria-label={overall ? `Average ${formatAverage(item.average)} of 5, ${overall.label}, from ${item.count}` : 'Not rated yet'}>
                <span className="jv-score-emoji" style={{ filter: overall ? `drop-shadow(0 0 10px ${accent[0]})` : 'grayscale(1)', opacity: overall ? 1 : 0.45 }}>
                  {overall?.emoji ?? '😶'}
                </span>
                <div>
                  <div className="jv-score-num">
                    <span className="jv-grad">{formatAverage(item.average)}</span>
                    {overall && <span style={{ fontSize: '.8rem', color: '#a0a0b4', fontWeight: 700 }}> {overall.label}</span>}
                  </div>
                  <div className="jv-score-sub">
                    {item.count === 0 ? 'not rated yet' : `${item.count} ${item.count === 1 ? 'rating' : 'ratings'}`}
                  </div>
                </div>
              </div>

              <div className="jv-rate">
                <div className="jv-meter" onMouseLeave={() => setHover(null)}>
                  {CRINGE_LEVELS.map((level) => (
                    <button
                      key={level.value}
                      type="button"
                      title={`${level.value} · ${level.label}`}
                      aria-label={`Rate ${level.value} of 5, ${level.label}`}
                      aria-pressed={item.myRating === level.value}
                      disabled={pending === item.id}
                      style={{ ['--l1' as string]: LEVEL_COLORS[level.value][0] }}
                      className={['jv-level', shown !== null && level.value <= shown ? 'lit' : '', item.myRating === level.value ? 'mine' : ''].join(' ')}
                      onMouseEnter={() => setHover({ id: item.id, value: level.value })}
                      onClick={() => rate(item.id, level.value)}
                    >
                      {level.emoji}
                    </button>
                  ))}
                </div>
                <div className="jv-hint">
                  {hint ? (
                    <>
                      {previewing ? 'Rate: ' : 'You: '}
                      <span style={{ color: hintColor }}>{hint.label}</span>
                    </>
                  ) : (
                    'Not rated by you'
                  )}
                </div>
              </div>

              <div className="jv-actions">
                {item.isMine && (
                  <>
                    <a className="jv-icon jv-edit" href={`/edit/${item.id}`} title="Edit" aria-label={`Edit ${item.phrase}`}>✏️</a>
                    <button type="button" className="jv-icon jv-del" title="Delete" aria-label={`Delete ${item.phrase}`} disabled={pending === item.id} onClick={() => remove(item.id)}>
                      🗑️
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
