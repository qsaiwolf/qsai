import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  metadataBase: new URL('https://qsai.vehosts.com'),
  title: 'Qsai Al-Deeb | Full-Stack & DevOps Architect',
  description: 'Personal portfolio highlighting modern web development, DevOps pipelines, and robust backend engineering.',
  openGraph: {
    title: 'Qsai Al-Deeb | Full-Stack & DevOps Architect',
    description: 'Personal portfolio highlighting modern web development, DevOps pipelines, and robust backend engineering.',
    url: 'https://qsai.vehosts.com',
    siteName: 'Qsai Al-Deeb Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Qsai Al-Deeb | Full-Stack & DevOps Architect',
    description: 'Personal portfolio highlighting modern web development, DevOps pipelines, and robust backend engineering.',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} style={{ scrollBehavior: 'smooth' }}>
      <body>{children}</body>
    </html>
  )
}
