import Image from 'next/image'

import { Gumb } from '@/components/ui/Gumb'
import { Manjka } from '@/components/ui/Manjka'
import { Razkrij } from '@/components/ui/Razkrij'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { oNas } from '@/lib/vsebina'

export function ONas() {
  return (
    <Sekcija podlaga="topla" id="o-nas">
      <Vsebnik>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <Razkrij>
            <div className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden rounded-slika bg-pesek">
              {oNas.portret ? (
                <Image src={oNas.portret} alt="Pika, ustanoviteljica studia" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-8">
                  <Manjka kaj="portret Pike za sekcijo O nas" />
                </div>
              )}
            </div>
          </Razkrij>

          <Razkrij zamik={0.1}>
            <div>
              <p className="nadnaslov mb-5">{oNas.nadnaslov}</p>
              <h2 className="text-h2-mala">{oNas.naslov}</h2>

              <div className="mt-7 space-y-5 text-uvod leading-relaxed text-tiho">
                {oNas.izsek.map((odstavek) => (
                  <p key={odstavek.slice(0, 24)}>{odstavek}</p>
                ))}
              </div>

              <p className="mt-8 font-naslov text-2xl font-naslovna text-besedilo/75">{oNas.podpis}</p>

              <Gumb href="/o-nas" videz="obrobljeni" velikost="velik" puscica className="mt-8">
                Spoznaj ekipo
              </Gumb>
            </div>
          </Razkrij>
        </div>
      </Vsebnik>
    </Sekcija>
  )
}
