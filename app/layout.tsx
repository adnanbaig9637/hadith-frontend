import React from "react"
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, Source_Serif_4, Amiri } from 'next/font/google'

import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
})

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-arabic',
})

export const metadata: Metadata = {
  title: 'AI Hadiths - Islamic Knowledge Platform',
  description: 'Explore authentic hadiths with intelligent AI assistance. A scholarly platform for Islamic learning.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          :root {
            --font-playfair: ${playfairDisplay.style.fontFamily};
            --font-inter: ${inter.style.fontFamily};
            --font-serif: ${sourceSerif.style.fontFamily};
            --font-arabic: ${amiri.style.fontFamily};
          }
        `}</style>
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
