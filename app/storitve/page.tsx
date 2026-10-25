import type { Metadata } from 'next'
import { Suspense } from 'react'

import { KatalogSeznam } from '@/components/sections/trgovina/KatalogSeznam'
import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { katalog, skupine } from '@/lib/storitve'

export const metadata: Metadata = {
  title: 'Storitve in cenik',
  description:
    'Cenik studia Pika na i v Kranju: obrvi, permanentni make-up, trepalnice, manikura, pedikura in depilacija. Cene in trajanja pri vsaki storitvi.',
  alternates: { canonical: '/storitve' },
}

export default function StoritvePage() {
  return (
    <>
      <GlavaStrani
        nadnaslov="Storitve"
        naslov="Cenik"
        uvod={`${katalog.length} storitev na enem mestu. Poiščite jih po imenu ali filtrirajte po skupini, trajanju in ceni — termin rezervirate s klikom.`}
      />

      <Sekcija tesno className="max-lg:pt-0">
        <Vsebnik>
          <Suspense>
            <KatalogSeznam katalog={katalog} skupine={skupine} />
          </Suspense>
        </Vsebnik>
      </Sekcija>
    </>
  )
}
