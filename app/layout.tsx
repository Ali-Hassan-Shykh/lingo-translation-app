import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Syne, Space_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
})
const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
})

const siteUrl = 'https://lingo-ai.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lingo — AI-Powered Real-Time Bluetooth Translation App',
    template: '%s | Lingo',
  },
  description:
    'Lingo — AI-powered real-time Bluetooth translation app. Translate any language instantly through your earbuds. Free to start.',
  keywords: [
    'real-time translation app',
    'AI translator earbuds',
    'Bluetooth translator',
    'language translation online free',
    'Lingo AI',
  ],
  authors: [{ name: 'Lingo' }],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Lingo — Break Every Language Barrier, Instantly',
    description:
      'AI-powered real-time Bluetooth translation app. Translate any language instantly through your earbuds. Free to start.',
    siteName: 'Lingo',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lingo — Break Every Language Barrier, Instantly',
    description:
      'AI-powered real-time Bluetooth translation app. Translate any language instantly through your earbuds.',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#060814',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${spaceMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
