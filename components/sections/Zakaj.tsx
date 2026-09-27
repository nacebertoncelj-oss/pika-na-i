import Image from 'next/image'

import { Manjka } from '@/components/ui/Manjka'
import { Razkrij } from '@/components/ui/Razkrij'
import { GlavaSekcije, Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { zakaj } from '@/lib/vsebina'

export function Zakaj() {
  return (
    <Sekcija podlaga="topla" id="zakaj">
      <Vsebnik>
        <Razkrij>
          <GlavaSekcije nadnaslov={zakaj.nadnaslov} naslov={zakaj.naslov} uvod={zakaj.uvod} />
        </Razkrij>

        <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-3 sm:gap-x-6 lg:gap-x-10">
          {zakaj.razlogi.map((razlog, i) => (
            <Razkrij key={razlog.naslov} zamik={i * 0.1}>
              <li>
                <div className="relative aspect-4/5 overflow-hidden rounded-slika bg-pesek">
                  {razlog.slika ? (
                    <Image
                      src={razlog.slika}
                      alt={razlog.naslov}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-6">
                      <Manjka kaj="fotografija za osebni pristop — topel kader s stranko" />
                    </div>
                  )}
                </div>

                <h3 className="mt-7 text-h3">{razlog.naslov}</h3>
                <p className="mt-3 text-telo leading-relaxed text-tiho">{razlog.besedilo}</p>
              </li>
            </Razkrij>
          ))}
        </ul>
      </Vsebnik>
    </Sekcija>
  )
}
