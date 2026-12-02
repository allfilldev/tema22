import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { AosInit } from '@/components/AosInit'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { site } from '@/content/site'
import { jakarta, nunito } from '@/fonts'
import './globals.css'

const defaultTitle = 'Asah Bimbingan Belajar Semarang'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: '%s | Asah Bimbingan Belajar' },
  description: site.description,
  // Brand fiktif dengan alamat dan nomor All Fill Dev: tidak diindeks (PRD, pertanyaan terbuka no. 4).
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: site.fullName,
    title: defaultTitle,
    description: site.description,
    images: [{ url: '/images/hero/hero-kelas.webp', width: 1376, height: 688, alt: 'Suasana kelas Asah' }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#0B1220',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${nunito.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-white px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Lewati ke konten
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ShowcaseCTA />
        <AosInit />
      </body>
    </html>
  )
}
