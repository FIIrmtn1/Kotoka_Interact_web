# Kotoka — Interactive Journey Website

An immersive 8-scene interactive demo for the Kotoka language learning app. Built for Thai learners encountering English vocabulary in real Bangkok moments.

## What It Is

A mobile-first web experience that walks users through the complete Kotoka word-capture flow — from the moment a word freezes you mid-conversation, to snapping it, anchoring it in memory, practicing it, and deploying it with confidence.

**Scenario:** A foreign colleague asks for a coffee recommendation in English. You freeze on the word _recommend_. Kotoka captures the moment. You never forget it again.

## Scenes

| # | Scene | Description |
|---|-------|-------------|
| 0 | **Arrival** | Particles assemble the KOTOKA logotype |
| 1 | **Freeze** | Bangkok café — the word _recommend_ freezes mid-chat |
| 2 | **Snap** | Camera viewfinder captures the café menu board |
| 3 | **Anchor** | Memory Object — 4 orbital rings (visual, audio, atmospheric, spatial) |
| 4 | **Flashcard** | Time-adaptive card flip reveals แนะนำ with definition |
| 5 | **Deployment** | Koko AI chat — use the word in a real sentence |
| 6 | **Map** | Bangkok vocabulary map — every word pinned to a place |
| 7 | **Invitation** | Bangkok skyline reveal + CTA to start your first Snap |

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4** (`@theme` tokens, no config file)
- **Framer Motion 11** + CSS keyframe animations
- **GSAP 3** (scene transitions)
- **Howler.js** (ambient audio)
- **Noto Sans Thai** + **Space Grotesk** (via `next/font`)

## Design System

| Token | Value | Use |
|-------|-------|-----|
| Background | `#0A0B1A` | All scenes |
| Bangkok Amber | `#FF6B35` | Primary CTA, accents |
| Koko Purple | `#8B5CF6` | AI assistant, Koko |
| Electric Cyan | `#00E5FF` | Camera UI, data tags |
| Gold | `#FFD700` | First word, Ari pin |
| Success | `#2ECC71` | Word activated state |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on a mobile-sized viewport (375px recommended).

## Build

```bash
npm run build
npm start
```

## Contact

contact@mykotoka.com
