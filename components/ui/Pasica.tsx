import Image from 'next/image'
import type { ReactNode } from 'react'

import { Razkrij } from '@/components/ui/Razkrij'

/**
 * Zaključna pasica podstrani: fotografija v loku, naslov, stavek in gumbi.
 * Ena oblika za vse strani, da zaključek nikjer ne izgleda kot pozabljen odstavek.
 */
export function Pasica({
  naslov,
  besedilo,
  slika,
  children,
}: {
  naslov: string
  besedilo: string
  slika: { src: string; alt: string }
  children: ReactNode
}) {
  return (
    <Razkrij zamik={0.1}>
      <div className="relative overflow-hidden rounded-kartica bg-rjava text-krem">
        <div className="grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14 lg:p-14">
          <div className="lg:order-2">
            <div className="lok relative mx-auto aspect-4/5 w-full max-w-[16rem] overflow-hidden bg-cokolada lg:ml-auto lg:max-w-xs">
              <Image src={slika.src} alt={slika.alt} fill sizes="(max-width: 1024px) 16rem, 20rem" className="object-cover" />
            </div>
          </div>

          <div className="text-center lg:order-1 lg:text-left">
            <h2 className="text-h2-mala text-krem">{naslov}</h2>
            <p className="mx-auto mt-4 max-w-md text-uvod leading-relaxed text-krem/70 lg:mx-0">{besedilo}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">{children}</div>
          </div>
        </div>
      </div>
    </Razkrij>
  )
}
