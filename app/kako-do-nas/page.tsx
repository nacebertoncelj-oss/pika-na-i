import type { Metadata } from 'next'

import { FotografijaZOznako } from '@/components/sections/FotografijaZOznako'
import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Gumb, IkonaZemljevid } from '@/components/ui/Gumb'
import { Manjka } from '@/components/ui/Manjka'
import { Razkrij } from '@/components/ui/Razkrij'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { Zastor } from '@/components/ui/Zastor'
import { kakoDoNas, navigacija, studio } from '@/lib/vsebina'

export const metadata: Metadata = {
  title: 'Kako do nas',
  description: `Studio Pika na i, ${studio.naslov}, ${studio.posta}. Kje parkirati in kako priti od parkirišča do vhoda.`,
  alternates: { canonical: '/kako-do-nas' },
}

export default function KakoDoNasPage() {
  return (
    <>
      <GlavaStrani
        nadnaslov={kakoDoNas.nadnaslov}
        naslov={kakoDoNas.naslov}
        uvod={`${studio.naslov}, ${studio.posta}. ${kakoDoNas.hoja}`}
        otrok={
          <div className="flex flex-wrap gap-3">
            {/*
              Zemljevida namenoma ne vdelamo. Vdelan okvir naloži Googlove piškotke in s tem
              zahteva pasico, na mobilnem pa krade drsenje. Povezava odpre telefonovo
              aplikacijo, ki zna navigirati in preračunati pot — česar slika ne zna.
            */}
            <Gumb href={navigacija.parkirisce} target="_blank" rel="noopener" velikost="velik" ikona={<IkonaZemljevid />}>
              Navigacija do parkirišča
            </Gumb>
            <Gumb href={navigacija.studio} target="_blank" rel="noopener" videz="obrobljeni" velikost="velik" ikona={<IkonaZemljevid />}>
              Navigacija do studia
            </Gumb>
          </div>
        }
      />

      <Sekcija tesno>
        <Vsebnik>
          <Zastor>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <Razkrij>
              {/* Na širokem zaslonu je slika visoka toliko kot besedilo ob njej; izrez ohrani obok, nišo in mizo. */}
              <FotografijaZOznako {...kakoDoNas.glavna} razmerje="aspect-4/3 lg:aspect-auto lg:h-full" pozicija="50% 52%" />
            </Razkrij>

            <Razkrij zamik={0.1}>
              <div className="space-y-8">
                <Blok naslov="Naslov">
                  <address className="text-uvod not-italic leading-relaxed">
                    {studio.polnoIme}
                    <br />
                    {studio.naslov}
                    <br />
                    {studio.posta}
                  </address>
                </Blok>

                <Blok naslov="Parkiranje">
                  {kakoDoNas.parkiranje ? (
                    <p className="text-telo leading-relaxed text-tiho">{kakoDoNas.parkiranje}</p>
                  ) : (
                    <Manjka kaj="kje se parkira, brezplačno ali plačljivo, koliko mest, omejitve" />
                  )}
                  <p className="mt-3 text-telo leading-relaxed text-tiho">{kakoDoNas.hoja}</p>
                </Blok>

                <Blok naslov="Naročanje">
                  <p className="text-telo leading-relaxed text-tiho">{studio.poDogovoru}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Gumb href={studio.lime} target="_blank" rel="noopener" puscica>
                      Rezerviraj
                    </Gumb>
                    <Gumb href={`tel:${studio.telefonKlic}`} videz="obrobljeni">
                      {studio.telefon}
                    </Gumb>
                  </div>
                </Blok>
              </div>
            </Razkrij>
          </div>
          </Zastor>
        </Vsebnik>
      </Sekcija>

      {/* Pot po korakih, za tiste, ki ne uporabljajo navigacije. */}
      <Sekcija podlaga="topla" tesno>
        <Vsebnik>
          <Zastor>
            <Razkrij>
              <p className="nadnaslov mb-5">Brez navigacije</p>
              <h2 className="text-h2-mala">Od parkirišča do vhoda.</h2>
            </Razkrij>

            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {[
                { slika: kakoDoNas.zemljevid, razmerje: 'aspect-4/3' },
                { slika: kakoDoNas.pogled, razmerje: 'aspect-4/3' },
                { slika: kakoDoNas.ulica, razmerje: 'aspect-4/3' },
              ].map(({ slika, razmerje }, i) => (
                <Razkrij key={i} zamik={i * 0.08}>
                  <li className="space-y-4">
                    {slika ? (
                      <FotografijaZOznako {...slika} razmerje={razmerje} />
                    ) : (
                      <div className="flex aspect-4/3 items-center justify-center rounded-kartica bg-pesek p-6 text-center ring-1 ring-travertin/40">
                        <Manjka kaj="fotografija vhoda z ulice" />
                      </div>
                    )}
                    <div className="flex gap-3 text-telo leading-relaxed text-tiho">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-rjava text-drobno tabular-nums text-krem">
                        {i + 1}
                      </span>
                      <span>{kakoDoNas.pot?.[i]}</span>
                    </div>
                  </li>
                </Razkrij>
              ))}
            </ol>
          </Zastor>
        </Vsebnik>
      </Sekcija>
    </>
  )
}

function Blok({ naslov, children }: { naslov: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-travertin/45 pt-6 first:border-t-0 first:pt-0">
      <h2 className="mb-3 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-besedilo/50">
        {naslov}
      </h2>
      {children}
    </div>
  )
}
