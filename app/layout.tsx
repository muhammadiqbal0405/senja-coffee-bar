import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Senja — Specialty Coffee Roastery & Coffee Bar in Braga, Bandung',
  description:
    'A perfect cup, a perfect moment. Senja roasts small-batch beans in Braga, Bandung and pours them slow — specialty espresso, velvety lattes, cold brew and non-coffee favourites in a calm, sunlit room.',
  keywords: [
    'specialty coffee Bandung',
    'coffee shop Braga',
    'roastery Bandung',
    'Senja coffee',
    'coffee bar Bandung',
    'latte Bandung',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Senja — A Perfect Cup, A Perfect Moment',
    description:
      'Specialty coffee roastery and coffee bar in Braga, Bandung. Small-batch beans roasted every Tuesday, poured with care all week.',
    siteName: 'Senja Roastery & Coffee Bar',
    locale: 'en_ID',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#2B1B14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
