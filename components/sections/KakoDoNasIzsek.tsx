import { Gumb } from '@/components/ui/Gumb'
import { Razkrij } from '@/components/ui/Razkrij'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { Zastor } from '@/components/ui/Zastor'
import { kakoDoNas, navigacija, studio } from '@/lib/vsebina'

export function KakoDoNasIzsek() {
  return (
    <Sekcija podlaga="topla" tesno id="kako-do-nas">
      <Vsebnik>
        <Zastor>
        <Razkrij>
          <div className="grid gap-10 rounded-kartica bg-bela p-8 ring-1 ring-travertin/35 sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div>
              <p className="nadnaslov mb-5">Kako do nas</p>
              <h2 className="text-h2-mala">Najdete nas v Kranju.</h2>

              <address className="mt-6 text-uvod not-italic leading-relaxed text-tiho">
                {studio.naslov}
                <br />
                {studio.posta}
              </address>

              <div className="mt-8 flex flex-wrap gap-3">
                <Gumb href="/kako-do-nas" velikost="velik" puscica>
                  Pot in parkiranje
                </Gumb>
                <Gumb href={navigacija.studio} target="_blank" rel="noopener" videz="obrobljeni" velikost="velik">
                  Navigacija
                </Gumb>
              </div>
            </div>

            <div className="space-y-4">
              <Podatek naslov="Parkiranje">
                {kakoDoNas.parkiranje && <p className="text-telo leading-relaxed text-tiho">{kakoDoNas.parkiranje}</p>}
                <p className="mt-3 text-telo leading-relaxed text-tiho">{kakoDoNas.hoja}</p>
              </Podatek>
              {kakoDoNas.pot && (
                <Podatek naslov="Pot od parkirišča">
                  <ol className="space-y-2 text-telo leading-relaxed text-tiho">
                    {kakoDoNas.pot.map((korak, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-pesek text-drobno tabular-nums text-besedilo/70">
                          {i + 1}
                        </span>
                        <span>{korak}</span>
                      </li>
                    ))}
                  </ol>
                </Podatek>
              )}
              <Podatek naslov="Naročanje">
                <p className="text-telo leading-relaxed text-tiho">{studio.poDogovoru}</p>
              </Podatek>
            </div>
          </div>
        </Razkrij>
        </Zastor>
      </Vsebnik>
    </Sekcija>
  )
}

function Podatek({ naslov, children }: { naslov: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-travertin/45 pt-4 first:border-t-0 first:pt-0">
      <h3 className="mb-2 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-besedilo/50">
        {naslov}
      </h3>
      {children}
    </div>
  )
}
