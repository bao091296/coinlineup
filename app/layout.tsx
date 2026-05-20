import type { Metadata } from 'next'
import './globals.css'
import { ToastProvider } from '@/components/ui/Toast'
import CookieBanner from '@/components/ui/CookieBanner'
import ScrollRevealProvider from '@/components/ui/ScrollRevealProvider'

export const metadata: Metadata = {
  title: 'CoinLineup — Crypto News, Guides & Market Intelligence',
  description: 'Your trusted source for cryptocurrency news, market analysis, guides, and blockchain updates.',
  openGraph: {
    title: 'CoinLineup',
    description: 'Your trusted source for crypto news & market intelligence',
    type: 'website',
  },
}

const themeScript = `
try {
  var t = localStorage.getItem('cl-theme');
  if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
} catch(e) {}
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ToastProvider>
          <ScrollRevealProvider />
          {children}
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  )
}
