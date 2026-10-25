import type { Metadata } from 'next'
import Link from 'next/link'

import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Gumb, Puscica } from '@/components/ui/Gumb'
import { Harmonika, type Vrstica } from '@/components/ui/Harmonika'
import { Manjka } from '@/components/ui/Manjka'
import { Razkrij } from '@/components/ui/Razkrij'
import { Pasica } from '@/components/ui/Pasica'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { Zastor } from '@/components/ui/Zastor'
import { studio, vprasanja } from '@/lib/vsebina'

export const metadata: Metadata = {
  title: 'Pogosta vprašanja',
  description:
    'Odpoved in prestavitev termina, plačilo, darilni boni in rezervacija — odgovori na najpogostejša vprašanja studia Pika na i.',
  alternates: { canonical: '/pogosta-vprasanja' },
}

/** Google zna vprašanja in odgovore prikazati neposredno v rezultatih iskanja. */
function podatkiZaGoogle() {
  const odgovorjena = vprasanja.filter((v) => v.odgovor?.length)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: odgovorjena.map((v) => ({
      '@type': 'Question',
      name: v.vprasanje,
      acceptedAnswer: { '@type': 'Answer', text: v.odgovor!.join(' ') },
    })),
  }
}

export default function VprasanjaPage() {
  const vrstice: Vrstica[] = vprasanja.map((v) => ({
    naslov: v.vprasanje,
    vsebina: (
      <div className="space-y-4">
        {v.odgovor?.map((odstavek, i) => <p key={i}>{odstavek}</p>)}

        {v.povezava && (
          <Link
            href={v.povezava.href}
            className="group inline-flex items-center gap-2 text-besedilo underline decoration-travertin underline-offset-4 transition-colors hover:decoration-rjava"
          >
            {v.povezava.besedilo}
            <Puscica className="size-3.5" />
          </Link>
        )}

        {v.koraki && (
          <div className="grid gap-8 sm:grid-cols-2">
            {v.koraki.map((sklop) => (
              <div key={sklop.naslov}>
                <h4 className="mb-3 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-besedilo/50">
                  {sklop.naslov}
                </h4>
                <ol className="space-y-2">
                  {sklop.koraki.map((korak, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="tabular-nums text-besedilo/40">{i + 1}.</span>
                      <span>{korak}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}

        {!v.odgovor && !v.koraki && <Manjka kaj="odgovor na to vprašanje" />}
      </div>
    ),
  }))

  return (
    <>
      <GlavaStrani
        nadnaslov="Pomoč"
        naslov="Pogosta vprašanja"
        uvod="Če odgovora ni med spodnjimi, nas pokličite ali pišite na Instagram — odgovorimo hitro."
      />

      <Sekcija tesno>
        <Vsebnik className="max-w-3xl">
          <Zastor>
            <Razkrij>
              <Harmonika vrstice={vrstice} privzetoOdprta={null} />
            </Razkrij>
          </Zastor>
        </Vsebnik>

        <Vsebnik className="mt-20">
          <Pasica
            naslov="Še kaj?"
            besedilo="Pokličite ali pišite — z veseljem odgovorimo in svetujemo, kaj bi vam najbolj ustrezalo."
            slika={{ src: '/fotke/proces/proces-09.jpg', alt: 'Pogovor s stranko v studiu' }}
          >
            <Gumb href={`tel:${studio.telefonKlic}`} videz="svetli" puscica>
              {studio.telefon}
            </Gumb>
            <Gumb href={studio.instagram} target="_blank" rel="noopener" videz="obrobljeniSvetli">
              Instagram
            </Gumb>
          </Pasica>
        </Vsebnik>
      </Sekcija>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podatkiZaGoogle()) }} />
    </>
  )
}
