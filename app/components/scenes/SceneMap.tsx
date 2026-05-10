'use client'
import { useState, useEffect } from 'react'

interface Props { onAdvance: () => void }

const pins = [
  { id: 'ari', x: 38, y: 38, word: 'recommend', thai: 'แนะนำ', place: 'Ari BTS', first: true, color: '#C4BAE8' },
  { id: 'asok', x: 55, y: 48, word: 'deadline', thai: 'กำหนดเวลา', place: 'Asok BTS', first: false, color: '#1AC8D8' },
  { id: 'silom', x: 48, y: 65, word: 'meeting', thai: 'การประชุม', place: 'Silom', first: false, color: '#1AC8D8' },
  { id: 'siam', x: 44, y: 52, word: 'available', thai: 'พร้อม', place: 'Siam BTS', first: false, color: '#1AC8D8' },
  { id: 'thonglor', x: 65, y: 45, word: 'postpone', thai: 'เลื่อน', place: 'Thonglor', first: false, color: '#1AC8D8' },
  { id: 'chatuchak', x: 42, y: 22, word: 'invoice', thai: 'ใบแจ้งหนี้', place: 'Chatuchak', first: false, color: '#1AC8D8' },
  { id: 'latphrao', x: 53, y: 30, word: 'colleague', thai: 'เพื่อนร่วมงาน', place: 'Lat Phrao', first: false, color: '#1AC8D8' },
]

export default function SceneMap({ onAdvance }: Props) {
  const [activePin, setActivePin] = useState<string | null>(null)
  const [visiblePins, setVisiblePins] = useState(0)
  const [showNarrative, setShowNarrative] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisiblePins(i)
      if (i >= pins.length) clearInterval(interval)
    }, 250)
    setTimeout(() => setShowNarrative(true), 2500)
    const auto = setTimeout(onAdvance, 25000)
    return () => { clearInterval(interval); clearTimeout(auto) }
  }, [])

  const active = pins.find(p => p.id === activePin)

  return (
    <section className="scene" style={{
      background: '#080910',
      padding: 0,
      position: 'relative',
    }}>
      {/* Map surface */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
      }}>
        {/* Grid lines — stylized map */}
        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.12 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={`${(i + 1) * 8}%`} x2="100%" y2={`${(i + 1) * 8}%`} stroke="#1A1830" strokeWidth="1" />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <line key={`v${i}`} x1={`${(i + 1) * 6}%`} y1="0" x2={`${(i + 1) * 6}%`} y2="100%" stroke="#1A1830" strokeWidth="1" />
          ))}
          {/* BTS lines */}
          <line x1="38%" y1="38%" x2="44%" y2="52%" stroke="#1AC8D8" strokeWidth="2" opacity="0.3" />
          <line x1="44%" y1="52%" x2="55%" y2="48%" stroke="#1AC8D8" strokeWidth="2" opacity="0.3" />
          <line x1="44%" y1="52%" x2="48%" y2="65%" stroke="#C4BAE8" strokeWidth="2" opacity="0.3" />
          <line x1="42%" y1="22%" x2="53%" y2="30%" stroke="#7868AA" strokeWidth="2" opacity="0.3" />
        </svg>

        {/* Bangkok label */}
        <div style={{
          position: 'absolute',
          left: '44%',
          top: '55%',
          transform: 'translate(-50%, -50%)',
          fontSize: '0.65rem',
          color: '#1A1830',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          fontWeight: 700,
          pointerEvents: 'none',
        }}>
          BANGKOK
        </div>

        {/* Pins */}
        {pins.map((pin, i) => (
          <div key={pin.id}>
            {/* Pulse ring for first pin */}
            {pin.first && (
              <div style={{
                position: 'absolute',
                left: `${pin.x}%`,
                top: `${pin.y}%`,
                transform: 'translate(-50%, -50%)',
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: `1px solid ${pin.color}`,
                opacity: visiblePins > i ? 0.4 : 0,
                animation: 'pulse-ring 2s ease-out infinite',
                pointerEvents: 'none',
              }} />
            )}
            <button
              onClick={() => setActivePin(activePin === pin.id ? null : pin.id)}
              style={{
                position: 'absolute',
                left: `${pin.x}%`,
                top: `${pin.y}%`,
                transform: 'translate(-50%, -50%)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                opacity: visiblePins > i ? 1 : 0,
                transition: 'opacity 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                minWidth: 44,
                minHeight: 44,
                justifyContent: 'center',
                padding: '4px',
              }}
              aria-label={pin.word}
            >
              <div style={{
                fontSize: pin.first ? '1.1rem' : '0.8rem',
                color: pin.color,
                textShadow: `0 0 10px ${pin.color}88`,
                lineHeight: 1,
              }}>
                {pin.first ? '★' : '●'}
              </div>
              {(activePin === pin.id || pin.first) && (
                <div style={{
                  fontSize: '0.6rem',
                  color: pin.first ? '#C4BAE8' : '#EBE6F8',
                  whiteSpace: 'nowrap',
                  background: 'rgba(13,13,26,0.9)',
                  border: `1px solid ${pin.color}44`,
                  borderRadius: 4,
                  padding: '1px 4px',
                }}>
                  {pin.word}
                </div>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Pin tooltip */}
      {active && (
        <div className="glass" style={{
          position: 'absolute',
          bottom: '18%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(260px, 80vw)',
          padding: '0.75rem 1rem',
          animation: 'slide-up 0.25s ease both',
          zIndex: 10,
        }}>
          <div style={{ fontSize: '0.65rem', color: '#1AC8D8', marginBottom: '0.3rem' }}>
            📍 {active.place}
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#EBE6F8' }}>{active.word}</div>
          <div className="thai" style={{ fontSize: '0.9rem', color: '#9B94C4' }}>{active.thai}</div>
        </div>
      )}

      {/* Narrative */}
      {showNarrative && (
        <div style={{
          position: 'absolute',
          top: '5%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(340px, 88vw)',
          textAlign: 'center',
          animation: 'fade-in 0.6s ease both',
          background: 'rgba(10,10,20,0.85)',
          borderRadius: 12,
          padding: '1rem',
        }}>
          <p style={{ fontSize: '0.85rem', color: '#EBE6F8', lineHeight: 1.7 }}>
            One word. Anchored in one moment.<br />
            <span style={{ color: '#9B94C4' }}>Now imagine every word you've ever needed —</span><br />
            <span style={{ color: '#1AC8D8' }}>each one pinned to a place you've been.</span>
          </p>
        </div>
      )}

      {/* Heading + CTA */}
      <div style={{
        position: 'absolute',
        bottom: '4%',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        animation: 'fade-in 0.6s ease 1s both',
      }}>
        <p style={{ fontSize: '0.75rem', color: '#5C5878', marginBottom: '0.75rem' }}>
          TAP any pin to explore
        </p>
        <button
          onClick={onAdvance}
          style={{
            background: 'var(--color-accent-primary)',
            color: '#0D0D1A',
            border: 'none',
            borderRadius: 999,
            padding: '0.75rem 2rem',
            fontSize: '0.875rem',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'inherit',
            minHeight: 44,
          }}
        >
          Your words live here. Start yours →
        </button>
      </div>
    </section>
  )
}
