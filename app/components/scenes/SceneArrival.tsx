'use client'
import { useEffect, useRef } from 'react'

interface Props { onAdvance: () => void }

export default function SceneArrival({ onAdvance }: Props) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const fired = useRef(false)

  function advance() {
    if (fired.current) return
    fired.current = true
    if (timerRef.current) clearTimeout(timerRef.current)
    onAdvance()
  }

  useEffect(() => {
    timerRef.current = setTimeout(advance, 8000)
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [])

  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    color: i % 3 === 0 ? '#FF6B35' : i % 3 === 1 ? '#00E5FF' : '#8B5CF6',
    delay: Math.random() * 3,
    dur: Math.random() * 4 + 3,
    dx: (Math.random() - 0.5) * 60,
    dy: (Math.random() - 0.5) * 60,
  }))

  return (
    <section
      className="scene"
      style={{ background: '#0A0B1A', cursor: 'pointer' }}
      onClick={advance}
      aria-label="Kotoka — tap to begin"
    >
      {/* Particles */}
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.color,
            opacity: 0.6,
            animation: `particle-drift ${p.dur}s ease-in-out ${p.delay}s infinite`,
            ['--dx' as string]: `${p.dx}px`,
            ['--dy' as string]: `${p.dy}px`,
          } as React.CSSProperties}
        />
      ))}

      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,107,53,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Logotype */}
      <div
        style={{
          textAlign: 'center',
          animation: 'assemble 1.2s var(--ease-out-expo) 0.3s both',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <h1 style={{
          fontFamily: 'var(--font-space-grotesk)',
          fontSize: 'clamp(3rem, 12vw, 8rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: '#F0F0F8',
          lineHeight: 1,
        }}>
          K<span style={{ color: '#FF6B35' }}>O</span>T<span style={{ color: '#00E5FF' }}>O</span>KA
        </h1>
        <p
          className="thai"
          style={{
            fontSize: 'clamp(1.2rem, 4vw, 2.2rem)',
            color: '#9B9BB4',
            marginTop: '0.5rem',
            animation: 'assemble 1s var(--ease-out-expo) 0.7s both',
          }}
        >
          โคโตกะ
        </p>
        <p style={{
          fontSize: '0.85rem',
          color: '#5C5C7A',
          marginTop: '1.5rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          animation: 'fade-in 1s ease 1.4s both',
        }}>
          Every word has a moment
        </p>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        animation: 'fade-in 1s ease 2s both',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
      }}>
        <div style={{
          display: 'flex',
          gap: '4px',
        }}>
          {[0,1,2].map(i => (
            <div key={i} style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: '#5C5C7A',
              animation: `glow-pulse 1.5s ease ${i * 0.3}s infinite`,
            }} />
          ))}
        </div>
        <span style={{ fontSize: '0.75rem', color: '#5C5C7A', letterSpacing: '0.1em' }}>
          TAP TO BEGIN
        </span>
      </div>
    </section>
  )
}
