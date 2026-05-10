'use client'
import { useState, useEffect } from 'react'

interface Props { onAdvance: () => void }

const rings = [
  {
    id: 'photo',
    emoji: '📷',
    label: 'Visual',
    color: '#1AC8D8',
    orbitR: 110,
    speed: 18,
    expandTitle: 'VISUAL RING',
    expandBody: 'The café menu where you first saw it.\nThat image is now part of the word.',
  },
  {
    id: 'audio',
    emoji: '🔊',
    label: 'Auditory',
    color: '#1AC8D8',
    orbitR: 150,
    speed: 24,
    expandTitle: 'AUDITORY RING',
    expandBody: 'cafe_ambient — the sound of the moment.\nYour brain filed the word here.',
  },
  {
    id: 'weather',
    emoji: '🌡',
    label: 'Atmospheric',
    color: '#C4BAE8',
    orbitR: 190,
    speed: 30,
    expandTitle: 'ATMOSPHERIC RING',
    expandBody: '31°C · humid · 14:30 — Bangkok afternoon.\nKotoka remembers the atmosphere, not just the answer.',
  },
  {
    id: 'location',
    emoji: '📍',
    label: 'Spatial',
    color: '#7868AA',
    orbitR: 230,
    speed: 38,
    expandTitle: 'SPATIAL RING',
    expandBody: 'Ari, Bangkok.\nEvery word has a place. This one lives in a café two stops from Siam.',
  },
]

export default function SceneAnchor({ onAdvance }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 50)
    const auto = setTimeout(onAdvance, 30000)
    return () => { clearInterval(id); clearTimeout(auto) }
  }, [])

  const t = tick * 50

  return (
    <section className="scene" style={{
      background: 'radial-gradient(ellipse 80% 70% at 50% 50%, #0D0E22 0%, #0D0D1A 100%)',
      userSelect: 'none',
    }}>
      {/* Starfield */}
      {Array.from({ length: 60 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${(i * 17) % 100}%`,
          top: `${(i * 23) % 100}%`,
          width: i % 5 === 0 ? 2 : 1,
          height: i % 5 === 0 ? 2 : 1,
          borderRadius: '50%',
          background: '#EBE6F8',
          opacity: 0.1 + (i % 4) * 0.08,
        }} />
      ))}

      {/* Orbital system */}
      <div style={{
        position: 'relative',
        width: 500,
        height: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Orbit tracks */}
        {rings.map(ring => (
          <div key={`track-${ring.id}`} style={{
            position: 'absolute',
            width: ring.orbitR * 2,
            height: ring.orbitR * 2,
            borderRadius: '50%',
            border: `1px solid ${ring.color}22`,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }} />
        ))}

        {/* Orbiting nodes */}
        {rings.map(ring => {
          const angle = (t / ring.speed) * (Math.PI / 180)
          const x = Math.cos(angle) * ring.orbitR
          const y = Math.sin(angle) * ring.orbitR
          return (
            <button
              key={`node-${ring.id}`}
              onClick={() => setExpanded(expanded === ring.id ? null : ring.id)}
              style={{
                position: 'absolute',
                left: `calc(50% + ${x}px - 20px)`,
                top: `calc(50% + ${y}px - 20px)`,
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: `${ring.color}22`,
                border: `1.5px solid ${ring.color}88`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                boxShadow: expanded === ring.id ? `0 0 20px ${ring.color}66` : 'none',
                transform: expanded === ring.id ? 'scale(1.3)' : 'scale(1)',
                zIndex: 3,
                minWidth: 44,
                minHeight: 44,
              }}
              aria-label={ring.expandTitle}
            >
              {ring.emoji}
            </button>
          )
        })}

        {/* Center word core */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          animation: 'float-word 3s ease-in-out infinite',
          zIndex: 4,
        }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#C4BAE8',
            textShadow: '0 0 30px rgba(196,186,232,0.6)',
            letterSpacing: '-0.02em',
          }}>
            recommend
          </div>
          <div className="thai" style={{
            fontSize: '1rem',
            color: '#9B94C4',
            marginTop: '0.2rem',
          }}>
            แนะนำ
          </div>
          {/* Pulse ring */}
          <div style={{
            position: 'absolute',
            inset: -12,
            borderRadius: '50%',
            border: '1px solid rgba(196,186,232,0.3)',
            animation: 'pulse-ring 2s ease-out infinite',
          }} />
        </div>

        {/* Ring labels */}
        {rings.map(ring => {
          const labelAngle = ((t / ring.speed) + 15) * (Math.PI / 180)
          const lx = Math.cos(labelAngle) * (ring.orbitR + 28)
          const ly = Math.sin(labelAngle) * (ring.orbitR + 28)
          return (
            <div key={`label-${ring.id}`} style={{
              position: 'absolute',
              left: `calc(50% + ${lx}px)`,
              top: `calc(50% + ${ly}px)`,
              transform: 'translate(-50%, -50%)',
              fontSize: '0.6rem',
              color: ring.color,
              opacity: 0.6,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}>
              {ring.label}
            </div>
          )
        })}
      </div>

      {/* Expanded ring card */}
      {expanded && (() => {
        const ring = rings.find(r => r.id === expanded)!
        return (
          <div className="glass" style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(340px, 90vw)',
            padding: '1rem 1.2rem',
            animation: 'slide-up 0.3s var(--ease-out-expo) both',
            borderColor: `${ring.color}44`,
            zIndex: 10,
          }}>
            <div style={{
              fontSize: '0.65rem',
              color: ring.color,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '0.4rem',
            }}>
              {ring.emoji} {ring.expandTitle}
            </div>
            <p style={{
              fontSize: '0.85rem',
              color: '#9B94C4',
              lineHeight: 1.6,
              whiteSpace: 'pre-line',
            }}>
              {ring.expandBody}
            </p>
          </div>
        )
      })()}

      {/* Narrative + CTA */}
      <div style={{
        position: 'absolute',
        top: '5%',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        width: 'min(340px, 90vw)',
        animation: 'fade-in 0.8s ease 0.5s both',
      }}>
        <p style={{ fontSize: '0.85rem', color: '#9B94C4', lineHeight: 1.7 }}>
          Your phone didn't just capture a word.<br />
          <span style={{ color: '#EBE6F8' }}>It captured the moment the word lived in.</span>
        </p>
        <p style={{ fontSize: '0.7rem', color: '#5C5878', marginTop: '0.5rem' }}>
          TAP each ring to explore
        </p>
      </div>

      <button
        onClick={onAdvance}
        style={{
          position: 'absolute',
          bottom: expanded ? 'calc(10% + 120px)' : '3%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'transparent',
          border: '1px solid rgba(235,230,248,0.15)',
          color: '#9B94C4',
          borderRadius: 999,
          padding: '0.6rem 1.5rem',
          fontSize: '0.8rem',
          cursor: 'pointer',
          fontFamily: 'inherit',
          minHeight: 44,
          transition: 'bottom 0.3s ease',
        }}
      >
        Now practice with the world you remember →
      </button>
    </section>
  )
}
