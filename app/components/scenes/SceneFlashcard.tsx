'use client'
import { useState, useEffect } from 'react'

interface Props { onAdvance: () => void }

function getTimeSlot() {
  const h = new Date().getHours()
  if (h >= 6 && h < 12) return 'morning'
  if (h >= 12 && h < 18) return 'midday'
  if (h >= 18 && h < 24) return 'evening'
  return 'night'
}

const timeConfig = {
  morning: {
    label: 'morning',
    gradient: 'linear-gradient(160deg, #1A2C5C 0%, #2E4A8C 100%)',
    particle: '☀️',
    textColor: '#7BB3FF',
  },
  midday: {
    label: 'midday',
    gradient: 'linear-gradient(160deg, #2C1A0A 0%, #5C3A0A 100%)',
    particle: '🌤',
    textColor: '#C4BAE8',
  },
  evening: {
    label: 'evening',
    gradient: 'linear-gradient(160deg, #1A0A2C 0%, #2C1A4A 100%)',
    particle: '🌙',
    textColor: '#C084FC',
  },
  night: {
    label: 'late night',
    gradient: 'linear-gradient(160deg, #0D0D1A 0%, #13112A 100%)',
    particle: '✦',
    textColor: '#9B94C4',
  },
}

export default function SceneFlashcard({ onAdvance }: Props) {
  const [flipped, setFlipped] = useState(false)
  const slot = getTimeSlot()
  const cfg = timeConfig[slot]
  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

  useEffect(() => {
    const auto = setTimeout(onAdvance, 20000)
    return () => clearTimeout(auto)
  }, [])

  return (
    <section className="scene" style={{ background: cfg.gradient, padding: '2rem' }}>
      {/* Atmospheric particles */}
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${10 + (i * 8) % 80}%`,
          top: `${5 + (i * 13) % 85}%`,
          fontSize: '0.7rem',
          opacity: 0.15,
          animation: `particle-drift ${4 + i % 3}s ease-in-out ${i * 0.4}s infinite`,
          ['--dx' as string]: `${(i % 3 - 1) * 20}px`,
          ['--dy' as string]: `${(i % 2 - 1) * 30}px`,
          pointerEvents: 'none',
        } as React.CSSProperties}>
          {cfg.particle}
        </div>
      ))}

      {/* Time indicator */}
      <div style={{
        position: 'absolute',
        top: '5%',
        right: '5%',
        background: 'rgba(13,13,26,0.6)',
        border: '1px solid rgba(235,230,248,0.08)',
        borderRadius: 8,
        padding: '0.4rem 0.8rem',
        fontSize: '0.75rem',
        color: cfg.textColor,
        display: 'flex',
        gap: '0.75rem',
        backdropFilter: 'blur(8px)',
      }}>
        <span>🕐 {timeStr}</span>
        <span>🌡 31°C</span>
        <span>💧 humid</span>
      </div>

      {/* Narrative */}
      <div style={{
        textAlign: 'center',
        marginBottom: '2rem',
        animation: 'fade-in 0.6s ease both',
      }}>
        <p style={{ color: '#9B94C4', fontSize: '0.9rem', lineHeight: 1.7 }}>
          The word is yours now.<br />
          But knowing a word and using it<br />
          <span style={{ color: '#EBE6F8' }}>are two different things.</span>
        </p>
        <p style={{ color: '#5C5878', fontSize: '0.75rem', marginTop: '0.5rem' }}>
          Your flashcard adjusts to right now —{' '}
          <span style={{ color: cfg.textColor }}>{cfg.label}</span>
        </p>
      </div>

      {/* Card */}
      <div
        style={{
          perspective: 1200,
          cursor: 'pointer',
          width: 'min(320px, 88vw)',
        }}
        onClick={() => { setFlipped(f => !f); setTimeout(onAdvance, 3000) }}
      >
        <div style={{
          position: 'relative',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          height: 200,
        }}>
          {/* Front */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            background: '#1A1830',
            borderRadius: 20,
            border: '1px solid rgba(235,230,248,0.08)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}>
            <div style={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: 700,
                color: '#EBE6F8',
                letterSpacing: '-0.02em',
              }}>
                recommend
              </div>
              <div style={{
                width: '60%',
                height: 1,
                background: 'rgba(235,230,248,0.1)',
                margin: '0.75rem auto',
              }} />
              <div style={{
                fontSize: '0.8rem',
                color: '#5C5878',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
              }}>
                <span style={{ color: '#1AC8D8', fontSize: '0.65rem' }}>⬡</span>
                TAP TO REVEAL
              </div>
            </div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              borderTop: '1px solid rgba(235,230,248,0.06)',
              paddingTop: '0.75rem',
            }}>
              <div style={{ fontSize: '0.65rem', color: '#5C5878' }}>
                🔊 café · 📍 Ari
              </div>
              <div style={{
                width: 40,
                height: 28,
                background: '#13112A',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.6rem',
                color: '#1AC8D8',
              }}>
                IMG
              </div>
            </div>
          </div>

          {/* Back */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(135deg, #1A1830 0%, #2A1F3A 100%)',
            borderRadius: 20,
            border: `1px solid ${cfg.textColor}33`,
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}>
            <div className="thai" style={{
              fontSize: '2.4rem',
              fontWeight: 700,
              color: cfg.textColor,
              textShadow: `0 0 20px ${cfg.textColor}66`,
            }}>
              แนะนำ
            </div>
            <div style={{ fontSize: '0.8rem', color: '#9B94C4', lineHeight: 1.5 }}>
              "To suggest something you think<br />someone will like"
            </div>
            <div style={{
              marginTop: '0.5rem',
              fontSize: '0.7rem',
              color: '#1AC8D8',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              ✓ Acquired at {timeStr} · café
            </div>
          </div>
        </div>
      </div>

      {/* Ready prompt */}
      <div style={{
        marginTop: '2rem',
        textAlign: 'center',
        animation: 'fade-in 0.6s ease 0.8s both',
      }}>
        <p style={{ color: '#5C5878', fontSize: '0.8rem' }}>Tap the card · auto-advances in 20s</p>
      </div>
    </section>
  )
}
