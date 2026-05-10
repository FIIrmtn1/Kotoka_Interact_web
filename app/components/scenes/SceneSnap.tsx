'use client'
import { useState } from 'react'

interface Props { onAdvance: () => void }

const dataTags = [
  { emoji: '📷', label: 'recommend', sub: 'English', pos: { top: '12%', left: '8%' }, delay: 0.8 },
  { emoji: '🔊', label: 'cafe_ambient', sub: '86% confidence', pos: { bottom: '18%', left: '8%' }, delay: 1.0 },
  { emoji: '🌡', label: '31°C · humid · 14:30', sub: 'Bangkok', pos: { top: '12%', right: '8%' }, delay: 1.2 },
  { emoji: '📍', label: 'Ari, Bangkok', sub: 'Geohash: w3gv42', pos: { bottom: '18%', right: '8%' }, delay: 1.4 },
]

export default function SceneSnap({ onAdvance }: Props) {
  const [snapped, setSnapped] = useState(false)
  const [flashing, setFlashing] = useState(false)
  const [tagsVisible, setTagsVisible] = useState(false)

  function handleSnap() {
    if (snapped) return
    setFlashing(true)
    setTimeout(() => setFlashing(false), 300)
    setTimeout(() => { setSnapped(true); setTagsVisible(true) }, 500)
    setTimeout(onAdvance, 3200)
  }

  return (
    <section className="scene" style={{
      background: '#080910',
      position: 'relative',
    }}>
      {/* Flash overlay */}
      {flashing && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'white',
          zIndex: 50,
          animation: 'fade-in 0.05s ease, shatter 0.3s ease 0.05s forwards',
        }} />
      )}

      {/* Viewfinder frame */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 380,
        aspectRatio: '9/16',
        maxHeight: '80dvh',
        border: '1px solid rgba(26,200,216,0.3)',
        borderRadius: 8,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Blurred café background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, #1a0f08 0%, #2d1a10 40%, #1a1208 100%)',
          filter: 'blur(0px)',
        }} />

        {/* Simulated café menu board */}
        <div style={{
          position: 'relative',
          zIndex: 2,
          background: 'rgba(20,12,6,0.85)',
          border: snapped ? '2px solid #1AC8D8' : '2px solid rgba(26,200,216,0.6)',
          borderRadius: 8,
          padding: '1.2rem 1.8rem',
          textAlign: 'center',
          transition: 'border-color 0.3s ease',
          animation: snapped ? 'none' : 'glow-pulse 2s ease-in-out infinite',
        }}>
          <div style={{
            fontSize: '0.65rem',
            color: '#1AC8D8',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.4rem',
          }}>
            Barista's Pick
          </div>
          <div style={{
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#EBE6F8',
            letterSpacing: '-0.01em',
          }}>
            TODAY'S RECOMMEND
          </div>
          <div className="thai" style={{
            fontSize: '1rem',
            color: '#9B94C4',
            marginTop: '0.3rem',
          }}>
            แนะนำของวันนี้
          </div>
          <div style={{
            marginTop: '0.6rem',
            fontSize: '0.75rem',
            color: '#5C5878',
          }}>
            Shizuoka Matcha Latte ¥380
          </div>
        </div>

        {/* Corner brackets */}
        {[
          { top: 8, left: 8, borderTop: '2px solid #1AC8D8', borderLeft: '2px solid #1AC8D8' },
          { top: 8, right: 8, borderTop: '2px solid #1AC8D8', borderRight: '2px solid #1AC8D8' },
          { bottom: 8, left: 8, borderBottom: '2px solid #1AC8D8', borderLeft: '2px solid #1AC8D8' },
          { bottom: 8, right: 8, borderBottom: '2px solid #1AC8D8', borderRight: '2px solid #1AC8D8' },
        ].map((s, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: 20,
            height: 20,
            ...s,
          }} />
        ))}

        {/* Data tags */}
        {tagsVisible && dataTags.map((tag, i) => (
          <div key={i} style={{
            position: 'absolute',
            ...tag.pos,
            background: 'rgba(13,13,26,0.92)',
            border: '1px solid rgba(26,200,216,0.3)',
            borderRadius: 6,
            padding: '0.3rem 0.5rem',
            fontSize: '0.7rem',
            color: '#1AC8D8',
            animation: `tag-fly-in 0.4s var(--ease-out-expo) ${tag.delay}s both`,
            ['--from-pos' as string]: i < 2 ? 'translateX(-40px)' : 'translateX(40px)',
            whiteSpace: 'nowrap',
          } as React.CSSProperties}>
            <span>{tag.emoji}</span>{' '}
            <strong style={{ color: '#EBE6F8' }}>{tag.label}</strong>
            <br />
            <span style={{ color: '#5C5878', fontSize: '0.6rem' }}>{tag.sub}</span>
          </div>
        ))}

        {/* Success overlay */}
        {snapped && (
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(0deg, rgba(26,200,216,0.15) 0%, transparent 100%)',
            padding: '0.75rem',
            textAlign: 'center',
            animation: 'slide-up 0.4s ease both',
          }}>
            <span style={{ color: '#1AC8D8', fontSize: '0.8rem', fontWeight: 600 }}>
              ✓ Memory Object created
            </span>
          </div>
        )}
      </div>

      {/* Shutter button */}
      {!snapped && (
        <button
          onClick={handleSnap}
          aria-label="Capture"
          style={{
            position: 'absolute',
            bottom: '5%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: 'transparent',
            border: '3px solid #C4BAE8',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'glow-pulse 2s ease-in-out infinite',
            minWidth: 44,
            minHeight: 44,
          }}
        >
          <div style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: '#C4BAE8',
            boxShadow: '0 0 20px rgba(196,186,232,0.6)',
          }} />
        </button>
      )}

      {/* Label */}
      {!snapped && (
        <p style={{
          position: 'absolute',
          bottom: '1.5%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.75rem',
          color: '#9B94C4',
          letterSpacing: '0.1em',
          whiteSpace: 'nowrap',
        }}>
          TAP to capture
        </p>
      )}
    </section>
  )
}
