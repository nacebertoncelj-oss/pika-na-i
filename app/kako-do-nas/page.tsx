import type { Metadata } from 'next'

import { FotografijaZOznako } from '@/components/sections/FotografijaZOznako'
import { GlavaStrani } from '@/components/ui/GlavaStrani'
import { Gumb } from '@/components/ui/Gumb'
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
            <Gumb href={navigacija.studio} target="_blank" rel="noopener" velikost="velik" puscica>
              Navigacija do studia
            </Gumb>
            <Gumb href={navigacija.parkirisce} target="_blank" rel="noopener" videz="obrobljeni" velikost="velik">
              Navigacija do parkirišča
            </Gumb>
          </div>
        }
      />

      <Sekcija tesno>
        <Vsebnik>
          <Zastor>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <Razkrij>
              {kakoDoNas.ulica ? (
                <FotografijaZOznako {...kakoDoNas.ulica} />
              ) : (
                <div className="flex aspect-4/3 items-center justify-center rounded-kartica bg-pesek p-10 text-center ring-1 ring-travertin/40">
                  <Manjka kaj="fotografija studia z ulice — pogled od tam, kjer pride stranka, z vidnimi vrati v živi meji" />
                </div>
              )}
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

                <Blok naslov="Pot od parkirišča do vhoda">
                  {kakoDoNas.pot ? (
                    <ol className="space-y-3 text-telo leading-relaxed text-tiho">
                      {kakoDoNas.pot.map((korak, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-pesek text-drobno tabular-nums text-besedilo/70">
                            {i + 1}
                          </span>
                          <span>{korak}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <Manjka kaj="opis poti po korakih" kdo="Nace" />
                  )}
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
