import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CenikSkupine } from '@/components/sections/CenikSkupine'
import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Pasica } from '@/components/ui/Pasica'
import { Gumb } from '@/components/ui/Gumb'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { cenaEur, skupinaPoSlugu, skupine } from '@/lib/storitve'
import { studio } from '@/lib/vsebina'

type Lastnosti = { params: Promise<{ skupina: string }> }

export function generateStaticParams() {
  return skupine.map((s) => ({ skupina: s.slug }))
}

export async function generateMetadata({ params }: Lastnosti): Promise<Metadata> {
  const { skupina: slug } = await params
  const skupina = skupinaPoSlugu(slug)
  if (!skupina) return {}

  return {
    title: `${skupina.ime} — cenik`,
    description: `${skupina.povzetek} Cene od ${cenaEur(skupina.odCene)} v studiu Pika na i v Kranju.`,
    alternates: { canonical: `/storitve/${skupina.slug}` },
  }
}

export default async function SkupinaPage({ params }: Lastnosti) {
  const { skupina: slug } = await params
  const skupina = skupinaPoSlugu(slug)
  if (!skupina) notFound()

  return (
    <>
      <GlavaStrani
        nadnaslov="Storitve"
        naslov={skupina.ime}
        uvod={skupina.povzetek}
        otrok={
          <Gumb href={studio.lime} target="_blank" rel="noopener" velikost="velik" puscica>
            Rezerviraj termin
          </Gumb>
        }
      />

      {/* Preklop med skupinami ostane pri roki, da ni treba nazaj na pregled. */}
      <nav aria-label="Skupine storitev" className="sticky top-[5.5rem] z-30 mt-6">
        <Vsebnik>
          <ul className="flex gap-1 overflow-x-auto rounded-full border border-travertin/40 bg-krem/85 p-1.5 backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {skupine.map((druga) => {
              const aktivna = druga.slug === skupina.slug
              return (
                <li key={druga.slug}>
                  <Link
                    href={`/storitve/${druga.slug}`}
                    aria-current={aktivna ? 'page' : undefined}
                    className={[
                      'block whitespace-nowrap rounded-full px-4 py-2 text-malo transition-colors duration-200',
                      aktivna ? 'bg-rjava text-krem' : 'text-besedilo/60 hover:bg-krem-topla hover:text-besedilo',
                    ].join(' ')}
                  >
                    {druga.ime}
                  </Link>
                </li>
              )
            })}
          </ul>
        </Vsebnik>
      </nav>

      <Sekcija tesno>
        <Vsebnik className="max-w-4xl">
          <CenikSkupine storitve={skupina.storitve} />

        </Vsebnik>

        <Vsebnik className="mt-20">
          <Pasica
            naslov="Kaj vam najbolj ustreza?"
            besedilo="Če niste prepričani, kaj izbrati, nas pokličite — svetujemo z veseljem in skupaj najdemo pravo storitev."
            slika={{ src: '/fotke/studio/studio-52.jpg', alt: 'Cenik na stojalu v niši studia' }}
          >
            <Gumb href={studio.lime} target="_blank" rel="noopener" videz="svetli" puscica>
              Rezerviraj
            </Gumb>
            <Gumb href={`tel:${studio.telefonKlic}`} videz="obrobljeniSvetli">
              {studio.telefon}
            </Gumb>
          </Pasica>
        </Vsebnik>
      </Sekcija>
    </>
  )
}
