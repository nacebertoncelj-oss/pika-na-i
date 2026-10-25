import Image from 'next/image'

import { Gumb } from '@/components/ui/Gumb'
import { Manjka } from '@/components/ui/Manjka'
import { Razkrij } from '@/components/ui/Razkrij'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { bon, studio } from '@/lib/vsebina'

export function DarilniBon() {
  return (
    <Sekcija podlaga="pesek" id="darilni-bon">
      <Vsebnik>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Razkrij>
            <div>
              <p className="nadnaslov mb-5">{bon.nadnaslov}</p>
              <h2 className="text-h2-mala">{bon.naslov}</h2>

              <div className="mt-6 space-y-4 text-uvod leading-relaxed text-besedilo/65">
                {bon.besedilo.map((odstavek) => (
                  <p key={odstavek.slice(0, 24)}>{odstavek}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Gumb href={`tel:${studio.telefonKlic}`} velikost="velik">
                  Pokliči {studio.telefon}
                </Gumb>
                <Gumb href={studio.instagram} target="_blank" rel="noopener" videz="obrobljeni" velikost="velik">
                  Piši na Instagram
                </Gumb>
              </div>

              {/* Na širokem zaslonu ob besedilu; na telefonu pod fotografijo (spodaj). */}
              <Prevzem className="mt-8 hidden lg:block" />
            </div>
          </Razkrij>

          <Razkrij zamik={0.1}>
            <div className="relative aspect-4/5 overflow-hidden rounded-slika bg-travertin/40">
              {bon.slika ? (
                <Image src={bon.slika} alt="Darilni bon studia Pika na i" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center p-8">
                  <Manjka kaj="fotografija darilnega bona (v gradivu sta dve)" />
                </div>
              )}
            </div>
          </Razkrij>

          <Prevzem className="lg:hidden" />
        </div>
      </Vsebnik>
    </Sekcija>
  )
}

function Prevzem({ className = '' }: { className?: string }) {
  return (
    <div className={`border-t border-travertin/50 pt-6 text-telo text-tiho ${className}`}>
      <p>
        Prevzem v studiu · {studio.naslov}, {studio.posta}
      </p>
      <p className="mt-2">{studio.poDogovoru}</p>
    </div>
  )
}
