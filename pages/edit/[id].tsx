import React, { useState } from 'react';
import { action } from '@void/react';
import { useRunner } from '../../src/client';

interface PageProps {
  jargon: {
    id: string;
    phrase: string;
    description: string | null;
  };
}

export default function EditPage({ jargon }: PageProps) {
  const { busy, message, run } = useRunner();
  const [phrase, setPhrase] = useState(jargon.phrase);
  const [description, setDescription] = useState(jargon.description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // On success the action redirects to the list.
    run(() => action('/edit/[id]?save', { params: { id: jargon.id }, data: { phrase, description } }), '🚀 PHRASE UPDATED!');
  };

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
    }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '900',
          margin: '0 0 0.5rem 0',
          background: 'linear-gradient(90deg, #00d4ff 0%, #00ff88 50%, #ffbe0b 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '1px',
        }}>
          ✏️ EDIT PHRASE ✏️
        </h2>
        <p style={{
          color: '#ffc864',
          margin: '0',
          fontSize: '1.1rem',
          fontWeight: '700',
          textShadow: '0 0 10px rgba(255, 200, 100, 0.3)',
        }}>
          Update the phrase and description
        </p>
      </div>

      {message && (
        <div style={{
          padding: '1.2rem',
          marginBottom: '2rem',
          background: message.ok 
            ? 'rgba(0, 255, 136, 0.15)'
            : 'rgba(255, 0, 110, 0.15)',
          border: `2px solid ${message.ok 
            ? '#00ff88'
            : '#ff006e'}`,
          borderRadius: '12px',
          fontSize: '1rem',
          fontWeight: '600',
          color: message.ok ? '#00ff88' : '#ff006e',
          boxShadow: message.ok
            ? '0 0 20px rgba(0, 255, 136, 0.3)'
            : '0 0 20px rgba(255, 0, 110, 0.3)',
        }}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '2rem' }}>
          <label htmlFor="phrase" style={{
            display: 'block',
            marginBottom: '0.75rem',
            fontWeight: '800',
            color: '#e0e0e0',
            fontSize: '1.1rem',
            background: 'linear-gradient(90deg, #00d4ff, #00ff88)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            💬 THE PHRASE *
          </label>
          <input
            id="phrase"
            type="text"
            required
            value={phrase}
            onChange={(e) => setPhrase(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem',
              borderRadius: '12px',
              border: '2px solid',
              borderColor: '#00d4ff',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#e0e0e0',
              fontSize: '1.05rem',
              fontFamily: 'inherit',
              backdropFilter: 'blur(20px)',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              textShadow: '0 0 10px rgba(0, 212, 255, 0.2)',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#00ff88';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.3), inset 0 0 10px rgba(0, 255, 136, 0.1)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#00d4ff';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <label htmlFor="description" style={{
            display: 'block',
            marginBottom: '0.75rem',
            fontWeight: '800',
            color: '#e0e0e0',
            fontSize: '1.1rem',
            background: 'linear-gradient(90deg, #ff006e, #ffbe0b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            📝 WHY IT'S CRINGE (OPTIONAL)
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem',
              borderRadius: '12px',
              border: '2px solid',
              borderColor: '#ff006e',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#e0e0e0',
              fontSize: '1.05rem',
              fontFamily: 'inherit',
              backdropFilter: 'blur(20px)',
              minHeight: '160px',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              resize: 'vertical',
              textShadow: '0 0 10px rgba(255, 0, 110, 0.2)',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#ffbe0b';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 190, 11, 0.3), inset 0 0 10px rgba(255, 190, 11, 0.1)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#ff006e';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
        }}>
          <button
            type="submit"
            disabled={busy}
            style={{
              flex: 1,
              padding: '1.1rem 2rem',
              background: busy
                ? 'rgba(0, 212, 255, 0.3)'
                : 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
              color: '#000',
              border: '2px solid #00ff88',
              borderRadius: '12px',
              fontWeight: '900',
              fontSize: '1.1rem',
              cursor: busy ? 'not-allowed' : 'pointer',
              opacity: busy ? 0.7 : 1,
              transition: 'all 0.3s ease',
              boxShadow: busy ? 'none' : '0 0 40px rgba(0, 255, 136, 0.4)',
              letterSpacing: '1px',
            }}
            onMouseEnter={(e) => {
              if (!busy) {
                e.currentTarget.style.boxShadow = '0 0 60px rgba(0, 255, 136, 0.6)';
                e.currentTarget.style.transform = 'scale(1.05) rotate(1deg)';
              }
            }}
            onMouseLeave={(e) => {
              if (!busy) {
                e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 255, 136, 0.4)';
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
              }
            }}
          >
            {busy ? '🚀 SAVING...' : '✨ SAVE'}
          </button>
          <a href="/" style={{
            padding: '1.1rem 2rem',
            background: 'linear-gradient(135deg, #ff006e, #ff4757)',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '12px',
            border: '2px solid #ff006e',
            fontWeight: '800',
            fontSize: '1.1rem',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 30px rgba(255, 0, 110, 0.4)',
            letterSpacing: '1px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #ffbe0b, #ff4757)';
            e.currentTarget.style.borderColor = '#ffbe0b';
            e.currentTarget.style.boxShadow = '0 0 50px rgba(255, 190, 11, 0.6)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #ff006e, #ff4757)';
            e.currentTarget.style.borderColor = '#ff006e';
            e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 0, 110, 0.4)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          >
            ← CANCEL
          </a>
        </div>
      </form>
    </div>
  );
}
