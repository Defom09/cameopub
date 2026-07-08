import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { LEDCursor } from '@/components/led-cursor'
import { ScrollProgress } from '@/components/scroll-progress'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'CameoPub - Publicité LED Mobile au Maroc',
  description: 'Agence leader de publicité LED mobile au Maroc. Campagnes dynamiques, visibilité maximale, résultats transformateurs.',
  generator: 'v0.app',
  keywords: ['publicité LED', 'publicité mobile', 'Maroc', 'marketing digital', 'campagnes dynamiques'],
  openGraph: {
    title: 'CameoPub - Publicité LED Mobile',
    description: 'Transformez la visibilité de votre marque avec l\'agence leader de publicité LED mobile au Maroc',
    url: 'https://cameoPub.ma',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#E5092F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${spaceGrotesk.variable} bg-background scroll-smooth cursor-none`}
    >
      <body className="antialiased">
        <ScrollProgress />
        <LEDCursor />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
