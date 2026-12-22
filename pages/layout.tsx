import React from 'react';
import { useShared } from '@void/react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { shownName } = useShared();
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #1a0a3e 25%, #2d0a4e 50%, #1a0a3e 75%, #0a0e27 100%)',
      color: '#e0e0e0',
      fontFamily: '"Inter", "Segoe UI", sans-serif',
      position: 'relative',
      overflow: 'hidden',
      animation: 'gradientShift 15s ease infinite',
    }}>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes shimmer {
          0% { left: -1000px; }
          100% { left: 1000px; }
        }
      `}</style>

      {/* Animated background elements */}
      <div style={{
        position: 'fixed',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(255, 100, 200, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 20s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          left: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(100, 200, 255, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 25s ease-in-out infinite reverse',
        }} />
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(150, 100, 255, 0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 30s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(255, 200, 100, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 22s ease-in-out infinite reverse',
        }} />
      </div>

      <header style={{
        position: 'relative',
        zIndex: 10,
        padding: '2rem',
        borderBottom: '2px solid',
        borderImage: 'linear-gradient(90deg, #ff006e, #00d4ff, #00ff88, #ff006e) 1',
        backdropFilter: 'blur(20px)',
        background: 'rgba(10, 14, 39, 0.4)',
        boxShadow: '0 8px 40px rgba(255, 0, 110, 0.1), 0 0 40px rgba(0, 212, 255, 0.05)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '900',
            margin: '0 0 0.5rem 0',
            background: 'linear-gradient(90deg, #ff006e 0%, #00d4ff 25%, #00ff88 50%, #ffbe0b 75%, #ff006e 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            backgroundSize: '200% 200%',
            animation: 'gradientShift 8s ease infinite',
            textShadow: '0 0 60px rgba(255, 0, 110, 0.3)',
            letterSpacing: '2px',
          }}>
            🔥 JARGON VOTE 🔥
          </h1>
          <p style={{
            fontSize: '1.2rem',
            background: 'linear-gradient(90deg, #00d4ff, #00ff88, #ffbe0b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 1.5rem 0',
            fontWeight: '600',
            letterSpacing: '1px',
          }}>
            ✨ RATE THE CRINGE ✨
          </p>
          <nav style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center',
          }}>
            <a href="/" style={{
              padding: '0.85rem 1.8rem',
              background: 'linear-gradient(135deg, #00d4ff, #0099ff)',
              color: '#000',
              textDecoration: 'none',
              borderRadius: '12px',
              border: '2px solid #00d4ff',
              fontWeight: '800',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              fontSize: '1rem',
              boxShadow: '0 0 20px rgba(0, 212, 255, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #00ff88, #00d4ff)';
              e.currentTarget.style.borderColor = '#00ff88';
              e.currentTarget.style.boxShadow = '0 0 40px rgba(0, 255, 136, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #00d4ff, #0099ff)';
              e.currentTarget.style.borderColor = '#00d4ff';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
            >
              🏆 HALL OF SHAME
            </a>
            <a href="/add" style={{
              padding: '0.85rem 1.8rem',
              background: 'linear-gradient(135deg, #ff006e, #ff4757, #ffbe0b)',
              color: '#000',
              textDecoration: 'none',
              borderRadius: '12px',
              border: '2px solid #ff006e',
              fontWeight: '800',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              fontSize: '1rem',
              boxShadow: '0 0 30px rgba(255, 0, 110, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #ffbe0b, #ff4757)';
              e.currentTarget.style.borderColor = '#ffbe0b';
              e.currentTarget.style.boxShadow = '0 0 50px rgba(255, 190, 11, 0.7), inset 0 0 20px rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'scale(1.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #ff006e, #ff4757, #ffbe0b)';
              e.currentTarget.style.borderColor = '#ff006e';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 0, 110, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
            >
              💥 ADD PHRASE
            </a>
            {shownName && (
              <a href="/settings" title="Change your display name" style={{
                marginLeft: 'auto', padding: '.6rem 1.1rem', borderRadius: 999, textDecoration: 'none',
                border: '2px solid rgba(167,139,250,.6)', background: 'rgba(167,139,250,.12)',
                color: '#e0e0e0', fontWeight: 700, fontSize: '.95rem', whiteSpace: 'nowrap',
              }}>
                ⚙️ <span style={{ color: '#a78bfa' }}>{shownName}</span>
              </a>
            )}
          </nav>
        </div>
      </header>

      <main style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem',
      }}>
        {children}
      </main>
    </div>
  );
}
