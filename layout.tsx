import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Great_Vibes } from 'next/font/google'

import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-great-vibes',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Unais & Unaiza | Wedding Invitation',
  description: 'You are cordially invited to celebrate the wedding of Unais Gaziani & Unaiza Khan on 23rd April 2026.',
  openGraph: {
    title: 'Unais & Unaiza | Wedding Invitation',
    description: 'You are cordially invited to celebrate the wedding of Unais Gaziani & Unaiza Khan.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#2d1414',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${greatVibes.variable}`}>
      <body className="font-serif antialiased overflow-hidden">{children}</body>
    </html>
  )
}
