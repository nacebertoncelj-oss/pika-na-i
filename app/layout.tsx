import type { Metadata } from 'next'
import { Cormorant_Garamond, Poppins } from 'next/font/google'

import { Navigacija } from '@/components/layout/Navigacija'
import { Noga } from '@/components/layout/Noga'
import { AkcijskaVrstica } from '@/components/layout/AkcijskaVrstica'
import { Ozadje } from '@/components/layout/Ozadje'
import { studio } from '@/lib/vsebina'

import './globals.css'

const serif = Cormorant_Garamond({
  subsets: ['latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--pisava-serif',
  display: 'swap',
})

const sans = Poppins({
  subsets: ['latin-ext'],
  weight: ['300', '400', '500', '600'],
  variable: '--pisava-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://pikanaistudio.com'),
  title: {
    default: 'Pika na i · Kozmetični studio v Kranju',
    template: '%s · Pika na i',
  },
  description:
    'Butični kozmetični studio v Kranju. Obrvi, permanentni make-up, trepalnice, manikura, pedikura in depilacija. Rezervirajte termin na spletu.',
  openGraph: {
    type: 'website',
    locale: 'sl_SI',
    siteName: 'Pika na i · Studio',
    title: 'Pika na i · Kozmetični studio v Kranju',
    description: 'Popolnost ni naključje, je pika na i.',
  },
  alternates: { canonical: '/' },
}

/** Podatki za Google — brez tega studio v zemljevidnih iskanjih težje najdejo. */
function podatkiZaGoogle() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: studio.polnoIme,
    description: 'Butični kozmetični studio v Kranju.',
    url: 'https://pikanaistudio.com',
    telephone: studio.telefonKlic,
    email: studio.eposta,
    address: {
      '@type': 'PostalAddress',
      streetAddress: studio.naslov,
      postalCode: studio.posta.split(' ')[0],
      addressLocality: studio.posta.split(' ').slice(1).join(' '),
      addressCountry: 'SI',
    },
    sameAs: [studio.instagram],
    priceRange: '€€',
  }
}

export default function KorenskaPostavitev({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="sl"
      data-scroll-behavior="smooth"
      className={`${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <Ozadje />
        <a
          href="#vsebina"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-rjava focus:px-5 focus:py-3 focus:text-sm focus:text-krem"
        >
          Preskoči na vsebino
        </a>

        <Navigacija />
        <main id="vsebina">{children}</main>
        <Noga />
        <AkcijskaVrstica />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(podatkiZaGoogle()) }}
        />
      </body>
    </html>
  )
}
