import React, { useState } from 'react';
import { action } from '@void/react';
import { useRunner } from '../src/client';
import { NAME_MAX } from '../src/profile';

interface Props {
  displayName: string;
  shortName: string;
}

const input: React.CSSProperties = {
  width: '100%', padding: '1rem', borderRadius: 12, border: '2px solid #00d4ff',
  background: 'rgba(255,255,255,0.08)', color: '#e0e0e0', fontSize: '1.05rem',
  fontFamily: 'inherit', boxSizing: 'border-box', outline: 'none',
};

export default function SettingsPage({ displayName, shortName }: Props) {
  const [name, setName] = useState(displayName);
  const { busy, message, run } = useRunner();
  const shown = name.trim() || shortName;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    run(() => action('/settings', { data: { displayName: name } }), name.trim() ? '✨ Name saved!' : '✨ Name cleared. Showing your short email.');
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: 900, margin: '0 0 .5rem', background: 'linear-gradient(90deg,#00d4ff,#a78bfa,#ff006e)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        ⚙️ YOUR NAME
      </h2>
      <p style={{ color: '#a0a0b0', margin: '0 0 2rem', lineHeight: 1.6 }}>
        Get credit for the phrases you add. Your name appears on all of them, and changing it updates every one.
        Leave it blank to show <strong style={{ color: '#00ff88' }}>{shortName}</strong>.
      </p>

      {message && (
        <div role="status" style={{ padding: '1rem', marginBottom: '1.5rem', borderRadius: 12, fontWeight: 600, border: `2px solid ${message.ok ? '#00ff88' : '#ff006e'}`, background: message.ok ? 'rgba(0,255,136,.12)' : 'rgba(255,0,110,.12)', color: message.ok ? '#00ff88' : '#ff6fa8' }}>
          {message.text}
        </div>
      )}

      <form onSubmit={save}>
        <label htmlFor="displayName" style={{ display: 'block', fontWeight: 800, marginBottom: '.75rem', color: '#00d4ff' }}>
          Display name
        </label>
        <input id="displayName" style={input} value={name} maxLength={NAME_MAX} placeholder={shortName} onChange={(e) => setName(e.target.value)} />
        <p style={{ fontSize: '.85rem', color: '#808090', margin: '.6rem 0 1.5rem' }}>
          2 to {NAME_MAX} characters: letters, numbers, spaces and . ' - _ · Names are unique.
        </p>
        <p style={{ margin: '0 0 2rem', color: '#c0c0d0' }}>
          Others will see: <strong style={{ color: '#ffbe0b' }}>{shown}</strong>
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" disabled={busy} style={{ flex: 1, padding: '1rem', borderRadius: 12, border: '2px solid #00ff88', background: 'linear-gradient(135deg,#00d4ff,#00ff88)', color: '#000', fontWeight: 900, fontSize: '1.05rem', cursor: busy ? 'wait' : 'pointer', opacity: busy ? 0.7 : 1 }}>
            {busy ? 'SAVING...' : '✨ SAVE NAME'}
          </button>
          <a href="/" style={{ padding: '1rem 2rem', borderRadius: 12, border: '2px solid #00d4ff', color: '#00d4ff', fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            ← BACK
          </a>
        </div>
      </form>
    </div>
  );
}
