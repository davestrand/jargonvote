import React, { useState } from 'react';
import { CRINGE_LEVELS } from './rating';

/** Accent colors by cringe level: cool for Mild, hot for Unbearable. */
export const LEVEL_COLORS: Record<number, [string, string]> = {
  1: ['#00ff88', '#00d4ff'],
  2: ['#00d4ff', '#a78bfa'],
  3: ['#ffbe0b', '#ff8c42'],
  4: ['#ff8c42', '#ff4757'],
  5: ['#ff006e', '#ff4757'],
};
export const UNRATED_COLORS: [string, string] = ['#6b6b80', '#9090a8'];

const css = `
  .cm-meter { display: flex; gap: var(--cm-gap); }
  .cm-level {
    flex: 1; font-size: var(--cm-size); padding: var(--cm-pad) 0; border-radius: 10px; cursor: pointer;
    background: rgba(255,255,255,0.06); border: 2px solid rgba(255,255,255,0.12);
    filter: grayscale(.7); opacity: .7; transition: all .15s ease;
  }
  .cm-level:hover:not(:disabled) { filter: none; opacity: 1; transform: translateY(-2px) scale(1.12); border-color: var(--l1); }
  .cm-level.lit { filter: none; opacity: 1; }
  .cm-level.picked { border-color: var(--l1); background: color-mix(in srgb, var(--l1) 25%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--l1) 60%, transparent); }
  .cm-level:disabled { cursor: wait; }
  .cm-hint { font-weight: 700; color: #a0a0b4; margin-top: .35rem; min-height: 1.2em; font-size: var(--cm-hint); }
`;

const SIZES = {
  sm: { '--cm-size': '1.3rem', '--cm-pad': '.3rem', '--cm-gap': '.3rem', '--cm-hint': '.72rem' },
  lg: { '--cm-size': '2rem', '--cm-pad': '.6rem', '--cm-gap': '.6rem', '--cm-hint': '.95rem' },
};

interface Props {
  /** The current pick, or null for none. */
  value: number | null;
  onPick: (value: number) => void;
  disabled?: boolean;
  size?: keyof typeof SIZES;
  /** Shown before the level label, e.g. "You: Painful". */
  pickedPrefix?: string;
  /** Shown when nothing is picked. */
  emptyHint: string;
}

/** The five-emoji Cringe Meter. Hovering previews a level; clicking picks it. */
export function CringeMeter({ value, onPick, disabled, size = 'sm', pickedPrefix = 'You: ', emptyHint }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value;
  const hint = shown ? CRINGE_LEVELS[shown - 1] : null;

  return (
    <div style={SIZES[size] as React.CSSProperties}>
      <style>{css}</style>
      <div className="cm-meter" role="group" aria-label="Cringe Meter" onMouseLeave={() => setHover(null)}>
        {CRINGE_LEVELS.map((level) => (
          <button
            key={level.value}
            type="button"
            title={`${level.value} · ${level.label}`}
            aria-label={`Rate ${level.value} of 5, ${level.label}`}
            aria-pressed={value === level.value}
            disabled={disabled}
            style={{ ['--l1' as string]: LEVEL_COLORS[level.value][0] }}
            className={['cm-level', shown !== null && level.value <= shown ? 'lit' : '', value === level.value ? 'picked' : ''].join(' ')}
            onMouseEnter={() => setHover(level.value)}
            onFocus={() => setHover(level.value)}
            onBlur={() => setHover(null)}
            onClick={() => onPick(level.value)}
          >
            {level.emoji}
          </button>
        ))}
      </div>
      <div className="cm-hint">
        {hint ? (
          <>
            {hover !== null ? 'Rate: ' : pickedPrefix}
            <span style={{ color: LEVEL_COLORS[hint.value][0] }}>
              {hint.emoji} {hint.label}
            </span>
          </>
        ) : (
          emptyHint
        )}
      </div>
    </div>
  );
}
