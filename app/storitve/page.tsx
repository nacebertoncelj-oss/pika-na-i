import type { Metadata } from 'next'
import Link from 'next/link'

import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Puscica } from '@/components/ui/Gumb'
import { Razkrij } from '@/components/ui/Razkrij'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { SlikaUmirjena } from '@/components/ui/SlikaUmirjena'
import { cenaEur, skupine, vseStoritve } from '@/lib/storitve'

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
        uvod={`${vseStoritve.length} storitev v sedmih skupinah. Pri vsaki je zapisano trajanje in cena, termin pa rezervirate na spletu.`}
      />

      <Sekcija>
        <Vsebnik>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skupine.map((skupina, i) => (
              <Razkrij key={skupina.slug} zamik={Math.min(i, 5) * 0.07}>
                <li className="h-full">
                  <Link
                    href={`/storitve/${skupina.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-kartica bg-bela ring-1 ring-travertin/35 transition-all duration-500 ease-mehko hover:shadow-plavajoce hover:ring-travertin/60"
                  >
                    <div className="relative aspect-3/2 overflow-hidden bg-pesek">
                      {skupina.slika && (
                        <SlikaUmirjena
                          src={skupina.slika}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="group-hover:scale-105"
                          style={{ objectPosition: skupina.slikaPolozaj }}
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="text-h3 leading-tight">{skupina.ime}</h2>
                        <span className="shrink-0 text-malo tabular-nums text-tiho">
                          od {cenaEur(skupina.odCene)}
                        </span>
                      </div>

                      <p className="mt-2.5 flex-1 text-malo leading-relaxed text-tiho">{skupina.povzetek}</p>

                      <span className="mt-5 flex items-center gap-2 text-malo text-besedilo/55">
                        Odpri cenik
                        <Puscica className="size-3.5" />
                      </span>
                    </div>
                  </Link>
                </li>
              </Razkrij>
            ))}
          </ul>
        </Vsebnik>
      </Sekcija>
    </>
  )
}
