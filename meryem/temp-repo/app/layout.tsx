import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Meryem Touhafi Riffi - Portfolio',
  description: 'Portfolio professionnel - Étudiante 1ère année ESISA',
  authors: [{ name: 'Meryem Touhafi Riffi' }],
  keywords: ['portfolio', 'ESISA', 'développement', 'informatique'],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://porte-for-me.vercel.app',
    title: 'Meryem Touhafi Riffi - Portfolio',
    description: 'Portfolio professionnel - Étudiante 1ère année ESISA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
