'use client'
import { useState, useEffect, useRef } from 'react'
import SceneArrival from './components/scenes/SceneArrival'
import SceneFreeze from './components/scenes/SceneFreeze'
import SceneSnap from './components/scenes/SceneSnap'
import SceneAnchor from './components/scenes/SceneAnchor'
import SceneFlashcard from './components/scenes/SceneFlashcard'
import SceneDeployment from './components/scenes/SceneDeployment'
import SceneMap from './components/scenes/SceneMap'
import SceneInvitation from './components/scenes/SceneInvitation'

const SCENE_COUNT = 8

export default function Home() {
  const [scene, setScene] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const advancedRef = useRef(false)

  function advance() {
    if (transitioning || scene >= SCENE_COUNT - 1) return
    setTransitioning(true)
    setTimeout(() => {
      setScene(s => s + 1)
      setTransitioning(false)
      advancedRef.current = false
    }, 400)
  }

  function onAdvance() {
    if (advancedRef.current) return
    advancedRef.current = true
    advance()
  }

  function onReplay() {
    setTransitioning(true)
    setTimeout(() => {
      setScene(0)
      setTransitioning(false)
      advancedRef.current = false
    }, 400)
  }

  function goToScene(i: number) {
    if (i === scene || transitioning) return
    setTransitioning(true)
    setTimeout(() => {
      setScene(i)
      setTransitioning(false)
      advancedRef.current = false
    }, 300)
  }

  // Reset advance guard on scene change
  useEffect(() => {
    advancedRef.current = false
  }, [scene])

  return (
    <main style={{
      position: 'fixed',
      inset: 0,
      background: '#0A0B1A',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Scene viewport */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 430,
        height: '100%',
        maxHeight: 932,
        overflow: 'hidden',
      }}>
        {/* Scene wrapper with fade transition */}
        <div
          key={scene}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? 'scale(0.98)' : 'scale(1)',
            transition: 'opacity 0.35s ease, transform 0.35s ease',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {scene === 0 && <SceneArrival onAdvance={onAdvance} />}
          {scene === 1 && <SceneFreeze onAdvance={onAdvance} />}
          {scene === 2 && <SceneSnap onAdvance={onAdvance} />}
          {scene === 3 && <SceneAnchor onAdvance={onAdvance} />}
          {scene === 4 && <SceneFlashcard onAdvance={onAdvance} />}
          {scene === 5 && <SceneDeployment onAdvance={onAdvance} />}
          {scene === 6 && <SceneMap onAdvance={onAdvance} />}
          {scene === 7 && <SceneInvitation onReplay={onReplay} />}
        </div>

        {/* Progress dots */}
        <div
          style={{
            position: 'absolute',
            top: '1.25rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '6px',
            zIndex: 100,
            padding: '6px 12px',
            background: 'rgba(10,11,26,0.5)',
            borderRadius: 999,
            backdropFilter: 'blur(8px)',
          }}
        >
          {Array.from({ length: SCENE_COUNT }, (_, i) => (
            <button
              key={i}
              onClick={() => goToScene(i)}
              aria-label={`Go to scene ${i + 1}`}
              style={{
                width: i === scene ? 20 : 6,
                height: 6,
                borderRadius: 999,
                background: i === scene
                  ? '#FF6B35'
                  : i < scene
                    ? 'rgba(255,107,53,0.4)'
                    : 'rgba(240,240,248,0.15)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'width 0.3s ease, background 0.3s ease',
                minWidth: 6,
                minHeight: 6,
              }}
            />
          ))}
        </div>

        {/* Scene label */}
        <div style={{
          position: 'absolute',
          top: '1.1rem',
          right: '1.25rem',
          fontSize: '0.6rem',
          color: 'rgba(240,240,248,0.25)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          zIndex: 100,
          fontFamily: 'var(--font-space-grotesk)',
          pointerEvents: 'none',
        }}>
          {['Arrival', 'Freeze', 'Snap', 'Anchor', 'Flashcard', 'Deploy', 'Map', 'Invitation'][scene]}
        </div>
      </div>

      {/* Ambient outer glow */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(255,107,53,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />
    </main>
  )
}
