import type { Metadata } from 'next'
import Image from 'next/image'

import { Galerija } from '@/components/sections/Galerija'
import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Gumb } from '@/components/ui/Gumb'
import { Manjka } from '@/components/ui/Manjka'
import { Pasica } from '@/components/ui/Pasica'
import { Razkrij } from '@/components/ui/Razkrij'
import { GlavaSekcije, Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { ekipa, oNas, studio } from '@/lib/vsebina'

export const metadata: Metadata = {
  title: 'O nas',
  description:
    'Studio Pika na i je butični kozmetični studio v Kranju. Spoznajte Piko, Urško in Nejo — tri strokovnjakinje, vsaka za svoje področje.',
  alternates: { canonical: '/o-nas' },
}

export default function ONasPage() {
  return (
    <>
      <GlavaStrani nadnaslov="O nas" naslov="Sem Pika." />

      <Sekcija tesno>
        <Vsebnik>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <Razkrij>
              <div className="relative aspect-4/5 overflow-hidden rounded-slika bg-pesek lg:sticky lg:top-28">
                {oNas.portret ? (
                  <Image src={oNas.portret} alt="Pika, ustanoviteljica studia" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center p-8">
                    <Manjka kaj="portret Pike" />
                  </div>
                )}
              </div>
            </Razkrij>

            <Razkrij zamik={0.1}>
              <div className="space-y-6 text-uvod leading-relaxed text-tiho">
                {oNas.celotno.map((odstavek, i) => (
                  <p key={i} className={i === 0 ? 'text-uvod leading-relaxed text-besedilo/85' : undefined}>
                    {odstavek}
                  </p>
                ))}
              </div>

              <p className="mt-10 font-naslov text-2xl font-naslovna text-besedilo/75">{oNas.podpis}</p>
            </Razkrij>
          </div>
        </Vsebnik>
      </Sekcija>

      <Sekcija podlaga="topla">
        <Vsebnik>
          <Razkrij>
            <GlavaSekcije
              nadnaslov="Ekipa"
              naslov="Naše strokovnjakinje"
              uvod="Tri strokovnjakinje, ena skupna vizija — poskrbeti, da se pri nas počutite lepe, urejene in dobrodošle."
            />
          </Razkrij>

          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-3">
            {ekipa.map((clanica, i) => (
              <Razkrij key={clanica.ime} zamik={i * 0.1}>
                <li>
                  <div className="relative aspect-4/5 overflow-hidden rounded-slika bg-pesek">
                    {clanica.portret ? (
                      <Image src={clanica.portret} alt={clanica.ime} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center p-6">
                        <Manjka kaj={`portret — ${clanica.ime}`} kdo="Nace" />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-6 text-h3">{clanica.ime}</h3>
                  <p className="mt-1 font-sans text-malo uppercase tracking-[0.12em] text-tiho">{clanica.vloga}</p>
                  <p className="mt-4 text-telo leading-relaxed text-tiho">{clanica.opis}</p>
                </li>
              </Razkrij>
            ))}
          </ul>
        </Vsebnik>
      </Sekcija>

      <Galerija />

      <Sekcija tesno>
        <Vsebnik>
          <Pasica
            naslov="Vzemite si čas zase."
            besedilo="Termin rezervirate na spletu v minuti. Če niste prepričani, kaj izbrati, nas pokličite — svetujemo z veseljem."
            slika={{ src: '/fotke/studio/studio-61.jpg', alt: 'Niše z izdelki v studiu' }}
          >
            <Gumb href={studio.lime} target="_blank" rel="noopener" videz="svetli" puscica>
              Rezerviraj termin
            </Gumb>
            <Gumb href="/kako-do-nas" videz="obrobljeniSvetli">
              Kako do nas
            </Gumb>
          </Pasica>
        </Vsebnik>
      </Sekcija>
    </>
  )
}
