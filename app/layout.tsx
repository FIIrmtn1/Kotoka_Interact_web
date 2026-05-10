import type { Metadata } from 'next'
import { Space_Grotesk, Noto_Sans_Thai } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const notoSansThai = Noto_Sans_Thai({
  subsets: ['thai'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-thai',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kotoka — Every word has a moment',
  description: 'Activation-first vocabulary for Bangkok. Snap a moment. Own the word.',
  openGraph: {
    title: 'Kotoka — Every word has a moment',
    description: 'Snap a sensory moment. Own the word forever.',
    siteName: 'Kotoka',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={`${spaceGrotesk.variable} ${notoSansThai.variable}`}>
      <body>{children}</body>
    </html>
  )
}
