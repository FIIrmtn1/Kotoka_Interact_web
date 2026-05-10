'use client'
import { useEffect, useState } from 'react'

interface Props { onAdvance: () => void }

const words = ["You're at a café with a foreign colleague.", "They ask — in English —", '"Can you recommend something?"', "You know the word.", "You've seen it in the app.", "You studied it last Tuesday.", "But right now..."]

export default function SceneFreeze({ onAdvance }: Props) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [frozen, setFrozen] = useState(false)
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const reveal = (i: number) => {
      if (i < words.length) {
        t = setTimeout(() => { setVisibleLines(i + 1); reveal(i + 1) }, i === 0 ? 600 : 900)
      } else {
        setTimeout(() => setFrozen(true), 600)
        setTimeout(() => setShowPrompt(true), 2000)
      }
    }
    reveal(0)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="scene" style={{
      background: 'linear-gradient(180deg, #0E0F20 0%, #12132B 100%)',
      padding: '2rem',
    }}>
      {/* Ambient desk layer */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255,107,53,0.08) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 560,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        position: 'relative',
        zIndex: 2,
      }}>
        {/* Narrative lines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {words.map((line, i) => (
            <p key={i} style={{
              fontSize: i === 2 ? '1rem' : '1.1rem',
              color: i === 2 ? '#FF6B35' : '#9B9BB4',
              fontStyle: i === 2 ? 'italic' : 'normal',
              opacity: visibleLines > i ? 1 : 0,
              transform: visibleLines > i ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 0.5s ease, transform 0.5s ease',
            }}>
              {line}
            </p>
          ))}
        </div>

        {/* Phone mockup */}
        {visibleLines >= 4 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            animation: 'slide-up 0.6s var(--ease-out-expo) both',
          }}>
            <div style={{
              width: 240,
              background: '#1E1F3A',
              borderRadius: 24,
              padding: '1rem',
              border: '1px solid rgba(240,240,248,0.08)',
              animation: frozen ? 'freeze-pulse 1.5s ease-in-out infinite' : 'none',
            }}>
              {/* Chat app header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '0.75rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid rgba(240,240,248,0.06)',
              }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#2E2F4A' }} />
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#F0F0F8', fontWeight: 600 }}>Alex (colleague)</div>
                  <div style={{ fontSize: '0.65rem', color: '#4ECDC4' }}>● Online</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: '0.7rem', color: '#5C5C7A' }}>
                  {frozen ? '00:23 ●' : '00:22'}
                </div>
              </div>

              {/* Message bubble */}
              <div style={{
                background: '#2E2F4A',
                borderRadius: '12px 12px 12px 4px',
                padding: '0.6rem 0.8rem',
                fontSize: '0.8rem',
                color: '#9B9BB4',
                marginBottom: '0.5rem',
              }}>
                Can you recommend something here?
              </div>

              {/* Reply input — frozen */}
              <div style={{
                background: '#12132B',
                borderRadius: 8,
                padding: '0.5rem 0.75rem',
                fontSize: '0.85rem',
                color: frozen ? 'transparent' : '#F0F0F8',
                position: 'relative',
                minHeight: 36,
                display: 'flex',
                alignItems: 'center',
              }}>
                {frozen ? (
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                  }}>
                    <span style={{ color: '#9B9BB4' }}>recom </span>
                    <span style={{
                      display: 'inline-block',
                      width: 60,
                      height: '1em',
                      background: 'rgba(255,75,75,0.4)',
                      borderRadius: 2,
                      filter: frozen ? 'blur(1px)' : 'none',
                      verticalAlign: 'middle',
                    }} />
                    <span style={{
                      display: 'inline-block',
                      width: 2,
                      height: '1.1em',
                      background: '#FF4B4B',
                      marginLeft: 2,
                      animation: 'cursor-blink 0.8s step-end 3, none',
                      verticalAlign: 'middle',
                    }} />
                  </span>
                ) : (
                  <span style={{ color: '#5C5C7A' }}>Reply...</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Transition prompt */}
        {showPrompt && (
          <div style={{
            textAlign: 'center',
            animation: 'fade-in 0.8s ease both',
          }}>
            <p style={{ color: '#9B9BB4', fontSize: '0.95rem', marginBottom: '1.2rem' }}>
              What if your phone could help differently?
            </p>
            <button
              onClick={onAdvance}
              style={{
                background: 'var(--color-accent-primary)',
                color: '#0A0B1A',
                border: 'none',
                borderRadius: 999,
                padding: '0.75rem 2rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                minHeight: 44,
              }}
            >
              Show me →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
