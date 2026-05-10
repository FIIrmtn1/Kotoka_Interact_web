'use client'
import { useEffect, useState } from 'react'

interface Props { onReplay: () => void }

const bangkokSkyline = `M0,100 L0,60 L8,60 L8,55 L12,55 L12,58 L16,58 L16,45 L18,45 L18,42 L20,42 L20,45 L22,45 L22,50 L26,50 L26,30 L28,30 L28,28 L30,28 L30,26 L32,26 L32,28 L34,28 L34,30 L36,30 L36,50 L40,50 L40,48 L42,48 L42,45 L44,45 L44,48 L48,48 L48,52 L52,52 L52,40 L54,40 L54,35 L55,35 L55,20 L56,20 L56,35 L57,35 L57,40 L60,40 L60,52 L64,52 L64,50 L66,50 L66,48 L68,48 L68,50 L70,50 L70,55 L74,55 L74,42 L76,42 L76,38 L78,38 L78,36 L80,36 L80,38 L82,38 L82,42 L84,42 L84,55 L88,55 L88,58 L90,58 L90,55 L92,55 L92,60 L96,60 L96,62 L100,62 L100,100 Z`

export default function SceneInvitation({ onReplay }: Props) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 900),
      setTimeout(() => setPhase(3), 1500),
      setTimeout(() => setPhase(4), 2200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section className="scene" style={{
      background: 'linear-gradient(180deg, #0D0D1A 0%, #06071000 50%, #0D0D1A 100%)',
      overflow: 'hidden',
      padding: '2rem',
    }}>
      {/* Stars */}
      {Array.from({ length: 80 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${(i * 13) % 100}%`,
          top: `${(i * 7) % 70}%`,
          width: i % 8 === 0 ? 2 : 1,
          height: i % 8 === 0 ? 2 : 1,
          borderRadius: '50%',
          background: '#EBE6F8',
          opacity: 0.05 + (i % 5) * 0.04,
          animation: `glow-pulse ${2 + (i % 4)}s ease ${(i % 10) * 0.3}s infinite`,
        }} />
      ))}

      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '80%',
        height: '30%',
        background: 'radial-gradient(ellipse at center, rgba(26,200,216,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Main content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        maxWidth: 500,
      }}>
        {/* Journey recap */}
        <div style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s var(--ease-out-expo)',
        }}>
          <p style={{ fontSize: '0.85rem', color: '#5C5878', lineHeight: 2, letterSpacing: '0.02em' }}>
            You felt the freeze.<br />
            You made the Snap.<br />
            You deployed the word.
          </p>
        </div>

        {/* Logotype */}
        <div style={{
          opacity: phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
          transition: 'all 0.9s var(--ease-out-expo)',
        }}>
          <h1 style={{
            fontFamily: 'var(--font-space-grotesk)',
            fontSize: 'clamp(3rem, 14vw, 6rem)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: '#EBE6F8',
            lineHeight: 0.95,
          }}>
            K<span style={{ color: '#1AC8D8' }}>O</span>T<span style={{ color: '#1AC8D8' }}>O</span>KA
          </h1>
          <p style={{
            fontSize: '0.85rem',
            color: '#9B94C4',
            marginTop: '0.75rem',
            letterSpacing: '0.04em',
          }}>
            Every word has a moment.{' '}
            <span style={{ color: '#EBE6F8' }}>Start capturing yours.</span>
          </p>
        </div>

        {/* CTAs */}
        <div style={{
          opacity: phase >= 3 ? 1 : 0,
          transform: phase >= 3 ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.7s var(--ease-out-expo)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          width: '100%',
          maxWidth: 320,
        }}>
          <a
            href="#"
            style={{
              background: '#1AC8D8',
              color: '#0D0D1A',
              borderRadius: 999,
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: 700,
              textDecoration: 'none',
              textAlign: 'center',
              display: 'block',
              boxShadow: '0 8px 32px rgba(26,200,216,0.35)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              minHeight: 44,
            }}
          >
            Start your first Snap →
          </a>
          <button
            onClick={onReplay}
            style={{
              background: 'transparent',
              border: '1px solid rgba(235,230,248,0.15)',
              color: '#9B94C4',
              borderRadius: 999,
              padding: '0.75rem 2rem',
              fontSize: '0.875rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
              textAlign: 'center',
              minHeight: 44,
            }}
          >
            ↩ Replay the journey
          </button>
        </div>

        {/* Language toggle */}
        <div style={{
          opacity: phase >= 4 ? 1 : 0,
          transition: 'opacity 0.6s ease',
          display: 'flex',
          gap: '1rem',
          fontSize: '0.75rem',
          color: '#5C5878',
        }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1AC8D8', fontFamily: 'inherit', fontSize: '0.75rem' }}>EN</button>
          <span>·</span>
          <button className="thai" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C5878', fontFamily: 'var(--font-noto-thai)', fontSize: '0.75rem' }}>ภาษาไทย</button>
          <span>·</span>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#5C5878', fontFamily: 'inherit', fontSize: '0.75rem' }}>中文</button>
        </div>
      </div>

      {/* Bangkok skyline */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        opacity: phase >= 2 ? 0.12 : 0,
        transform: phase >= 2 ? 'translateY(0)' : 'translateY(40px)',
        transition: 'all 1.2s var(--ease-out-expo)',
      }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 'auto', maxHeight: '35vh', display: 'block' }}>
          <path d={bangkokSkyline} fill="#1A1830" />
        </svg>
      </div>
    </section>
  )
}
