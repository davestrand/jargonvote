import React, { useState } from 'react';
import { action, useShared } from '@void/react';
import { useRunner } from '../src/client';
import { NAME_MAX } from '../src/profile';
import { CringeMeter } from '../src/cringe-meter';

export default function AddPage() {
  const { displayName: currentName, shownName } = useShared();
  const [phrase, setPhrase] = useState('');
  const [description, setDescription] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [rating, setRating] = useState<number | null>(null);
  const { busy, message, run } = useRunner();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      phrase,
      description,
      ...(rating ? { rating } : {}),
      ...(currentName ? {} : { displayName }),
    };
    // On success the action redirects to the list.
    run(() => action('/add?save', { data }), '🚀 JARGON ADDED!');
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
          background: 'linear-gradient(90deg, #ff006e 0%, #ff4757 50%, #ffbe0b 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '1px',
        }}>
          🚨 ROAST THE JARGON 🚨
        </h2>
        <p style={{
          color: '#00ff88',
          margin: '0',
          fontSize: '1.1rem',
          fontWeight: '700',
          textShadow: '0 0 10px rgba(0, 255, 136, 0.3)',
        }}>
          Share a cringe corporate phrase that makes you scream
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
            placeholder="synergy • circle back • move the needle • deep dive..."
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
            placeholder="Share a funny story, a time it was used, or why it makes you want to flip your desk..."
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

        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '.75rem' }}>
            <span id="rating-label" style={{ fontWeight: 800, fontSize: '1.1rem', background: 'linear-gradient(90deg, #00ff88, #ffbe0b, #ff006e)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              🌡️ HOW CRINGE IS IT? (OPTIONAL)
            </span>
            {rating && (
              <button type="button" onClick={() => setRating(null)} style={{ background: 'none', border: 'none', color: '#a0a0b4', cursor: 'pointer', fontSize: '.85rem', textDecoration: 'underline', fontFamily: 'inherit' }}>
                clear
              </button>
            )}
          </div>
          <CringeMeter
            size="lg"
            value={rating}
            onPick={setRating}
            disabled={busy}
            pickedPrefix="Your rating: "
            emptyHint="Rate it now so it lands in the right spot on the leaderboard. Skip it and it starts unrated."
          />
        </div>

        <div style={{ marginBottom: '2.5rem', padding: '1.2rem', borderRadius: 12, border: '2px dashed rgba(167,139,250,.5)', background: 'rgba(167,139,250,.08)' }}>
          {currentName ? (
            <p style={{ margin: 0, color: '#c0c0d0' }}>
              🏆 Credit goes to <strong style={{ color: '#ffbe0b' }}>{currentName}</strong> ·{' '}
              <a href="/settings" style={{ color: '#a78bfa', fontWeight: 700 }}>change name</a>
            </p>
          ) : (
            <>
              <label htmlFor="displayName" style={{ display: 'block', marginBottom: '.6rem', fontWeight: 800, color: '#a78bfa', fontSize: '1.05rem' }}>
                🏆 YOUR NAME FOR THE CREDIT (OPTIONAL)
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                maxLength={NAME_MAX}
                placeholder={shownName ?? ''}
                onChange={(e) => setDisplayName(e.target.value)}
                style={{ width: '100%', padding: '.85rem 1rem', borderRadius: 10, border: '2px solid #a78bfa', background: 'rgba(255,255,255,.08)', color: '#e0e0e0', fontSize: '1rem', fontFamily: 'inherit', boxSizing: 'border-box' }}
              />
              <p style={{ margin: '.6rem 0 0', fontSize: '.85rem', color: '#808090' }}>
                Set once, used on all your phrases. Change it any time in <a href="/settings" style={{ color: '#a78bfa' }}>settings</a>.
                Leave blank to show <strong style={{ color: '#c0c0d0' }}>{shownName}</strong>.
              </p>
            </>
          )}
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
                ? 'rgba(255, 0, 110, 0.3)'
                : 'linear-gradient(135deg, #ff006e 0%, #ff4757 50%, #ffbe0b 100%)',
              color: '#000',
              border: '2px solid #ffbe0b',
              borderRadius: '12px',
              fontWeight: '900',
              fontSize: '1.1rem',
              cursor: busy ? 'not-allowed' : 'pointer',
              opacity: busy ? 0.7 : 1,
              transition: 'all 0.3s ease',
              boxShadow: busy ? 'none' : '0 0 40px rgba(255, 0, 110, 0.4)',
              letterSpacing: '1px',
            }}
            onMouseEnter={(e) => {
              if (!busy) {
                e.currentTarget.style.boxShadow = '0 0 60px rgba(255, 190, 11, 0.6)';
                e.currentTarget.style.transform = 'scale(1.05) rotate(-1deg)';
              }
            }}
            onMouseLeave={(e) => {
              if (!busy) {
                e.currentTarget.style.boxShadow = '0 0 40px rgba(255, 0, 110, 0.4)';
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
              }
            }}
          >
            {busy ? '🚀 POSTING...' : '💥 SUBMIT NOW'}
          </button>
          <a href="/" style={{
            padding: '1.1rem 2rem',
            background: 'linear-gradient(135deg, #00d4ff, #0099ff)',
            color: '#000',
            textDecoration: 'none',
            borderRadius: '12px',
            border: '2px solid #00d4ff',
            fontWeight: '800',
            fontSize: '1.1rem',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)',
            letterSpacing: '1px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
            e.currentTarget.style.borderColor = '#00ff88';
            e.currentTarget.style.boxShadow = '0 0 50px rgba(0, 255, 136, 0.6)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #00d4ff, #0099ff)';
            e.currentTarget.style.borderColor = '#00d4ff';
            e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.4)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
          >
            ← BACK
          </a>
        </div>
      </form>
    </div>
  );
}
