'use client'
import { useState, useRef, useEffect } from 'react'

interface Props { onAdvance: () => void }

const PRE_FILL = "I can recommend this place — they use Shizuoka matcha, the aroma is incredible and the finish is really smooth."

type MsgRole = 'koko' | 'user' | 'koko-reply'
interface Msg { role: MsgRole; text: string; delay: number }

const conversation: Msg[] = [
  { role: 'koko', text: 'Your foreign colleague just asked — in English — for a coffee spot.\n\nHow would you suggest a good place to them?', delay: 0 },
]

export default function SceneDeployment({ onAdvance }: Props) {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [activated, setActivated] = useState(false)
  const [showReply, setShowReply] = useState(false)
  const [typing, setTyping] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSubmit() {
    if (!input.trim() || submitted) return
    setSubmitted(true)
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setShowReply(true)
      setTimeout(() => setActivated(true), 600)
    }, 1500)
    setTimeout(onAdvance, 6000)
  }

  function useFill() {
    setInput(PRE_FILL)
    inputRef.current?.focus()
  }

  return (
    <section className="scene" style={{
      background: 'linear-gradient(180deg, #0A0B1A 0%, #100B1E 100%)',
      padding: '1.5rem',
    }}>
      {/* Ambient koko glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '40%',
        background: 'radial-gradient(ellipse 60% 40% at 30% 0%, rgba(139,92,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Scenario prompt */}
      <div style={{
        width: 'min(400px, 92vw)',
        marginBottom: '1rem',
        animation: 'fade-in 0.5s ease both',
      }}>
        <div className="glass" style={{
          padding: '0.75rem 1rem',
          borderColor: 'rgba(139,92,246,0.2)',
        }}>
          <p style={{ fontSize: '0.8rem', color: '#9B9BB4', lineHeight: 1.6 }}>
            <span style={{ color: '#8B5CF6' }}>Scenario:</span>{' '}
            Your foreign colleague asks — in English — for a coffee recommendation.
          </p>
        </div>
      </div>

      {/* Chat */}
      <div style={{
        width: 'min(400px, 92vw)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        flex: 1,
      }}>
        {/* Koko message */}
        <div style={{
          display: 'flex',
          gap: '0.6rem',
          alignItems: 'flex-start',
          animation: 'slide-up 0.4s ease both',
        }}>
          {/* Avatar */}
          <div style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.9rem',
            flexShrink: 0,
            boxShadow: '0 0 12px rgba(139,92,246,0.4)',
            minWidth: 36,
          }}>
            ⬡
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', color: '#8B5CF6', marginBottom: '0.3rem', letterSpacing: '0.05em' }}>
              KOKO
            </div>
            <div style={{
              background: '#1E1F3A',
              borderRadius: '4px 16px 16px 16px',
              padding: '0.75rem 1rem',
              fontSize: '0.875rem',
              color: '#F0F0F8',
              lineHeight: 1.6,
              border: '1px solid rgba(139,92,246,0.2)',
              whiteSpace: 'pre-line',
              maxWidth: 280,
            }}>
              {conversation[0].text}
            </div>
          </div>
        </div>

        {/* User message */}
        {submitted && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'slide-up 0.3s ease both',
          }}>
            <div style={{
              background: activated ? 'rgba(46,204,113,0.15)' : '#FF6B35',
              border: activated ? '1px solid rgba(46,204,113,0.4)' : 'none',
              borderRadius: '16px 4px 16px 16px',
              padding: '0.75rem 1rem',
              fontSize: '0.875rem',
              color: activated ? '#2ECC71' : '#0A0B1A',
              maxWidth: 280,
              lineHeight: 1.5,
              animation: activated ? 'word-activate 0.6s ease both' : 'none',
              boxShadow: activated ? '0 0 20px rgba(46,204,113,0.3)' : 'none',
              transition: 'background 0.4s ease, color 0.4s ease',
              fontWeight: 600,
            }}>
              {input}
            </div>
          </div>
        )}

        {/* Typing indicator */}
        {typing && (
          <div style={{
            display: 'flex',
            gap: '0.6rem',
            alignItems: 'center',
            animation: 'fade-in 0.3s ease both',
          }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>⬡</div>
            <div style={{ display: 'flex', gap: '4px', padding: '0.75rem 1rem', background: '#1E1F3A', borderRadius: '4px 16px 16px 16px' }}>
              {[0,1,2].map(i => (
                <div key={i} style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#00E5FF',
                  animation: `glow-pulse 0.8s ease ${i * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}

        {/* Koko reply */}
        {showReply && (
          <div style={{
            display: 'flex',
            gap: '0.6rem',
            alignItems: 'flex-start',
            animation: 'slide-up 0.4s ease both',
          }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 12px rgba(139,92,246,0.4)', minWidth: 36 }}>⬡</div>
            <div>
              <div style={{ fontSize: '0.65rem', color: '#8B5CF6', marginBottom: '0.3rem' }}>KOKO</div>
              <div style={{
                background: '#1E1F3A',
                borderRadius: '4px 16px 16px 16px',
                padding: '0.75rem 1rem',
                fontSize: '0.875rem',
                color: '#F0F0F8',
                lineHeight: 1.6,
                border: '1px solid rgba(46,204,113,0.3)',
                maxWidth: 280,
              }}>
                <span className="thai" style={{ color: '#2ECC71' }}>ถูกต้องมาก! ✓</span>
                <br />
                You didn't just know the word.
                <br />
                <strong>You used it. That's the difference.</strong>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input area */}
      {!submitted && (
        <div style={{
          width: 'min(400px, 92vw)',
          marginTop: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          animation: 'slide-up 0.4s ease 0.3s both',
        }}>
          {/* Tap-to-fill */}
          <button
            onClick={useFill}
            style={{
              background: 'rgba(255,107,53,0.12)',
              border: '1px solid rgba(255,107,53,0.3)',
              borderRadius: 8,
              padding: '0.6rem 1rem',
              fontSize: '0.8rem',
              color: '#FF6B35',
              cursor: 'pointer',
              fontFamily: 'inherit',
              textAlign: 'left',
              lineHeight: 1.4,
              minHeight: 44,
            }}
          >
            💡 <span style={{ color: '#9B9BB4' }}>I can recommend this place — </span>
            <span style={{ color: '#FF6B35' }}>tap to fill</span>
          </button>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="Type your response..."
              style={{
                flex: 1,
                background: '#1E1F3A',
                border: '1px solid rgba(240,240,248,0.1)',
                borderRadius: 8,
                padding: '0.75rem 1rem',
                fontSize: '0.875rem',
                color: '#F0F0F8',
                fontFamily: 'inherit',
                outline: 'none',
                minHeight: 44,
              }}
            />
            <button
              onClick={handleSubmit}
              disabled={!input.trim()}
              style={{
                background: input.trim() ? '#FF6B35' : '#1E1F3A',
                border: 'none',
                borderRadius: 8,
                padding: '0 1rem',
                color: input.trim() ? '#0A0B1A' : '#5C5C7A',
                fontSize: '1.1rem',
                cursor: input.trim() ? 'pointer' : 'default',
                fontFamily: 'inherit',
                minWidth: 44,
                minHeight: 44,
                transition: 'background 0.2s ease',
              }}
            >
              ▶
            </button>
          </div>
        </div>
      )}

      {/* Success CTA */}
      {activated && (
        <div style={{
          marginTop: '1.5rem',
          textAlign: 'center',
          animation: 'fade-in 0.6s ease both',
        }}>
          <div style={{
            fontSize: '1rem',
            color: '#2ECC71',
            fontWeight: 600,
            marginBottom: '0.75rem',
          }}>
            Activated. ✓
          </div>
          <button
            onClick={onAdvance}
            style={{
              background: 'transparent',
              border: '1px solid rgba(240,240,248,0.15)',
              color: '#9B9BB4',
              borderRadius: 999,
              padding: '0.6rem 1.5rem',
              fontSize: '0.8rem',
              cursor: 'pointer',
              fontFamily: 'inherit',
              minHeight: 44,
            }}
          >
            See your whole vocabulary →
          </button>
        </div>
      )}
    </section>
  )
}
