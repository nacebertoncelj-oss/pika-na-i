import type { ReactNode } from 'react'

import { Vsebnik } from '@/components/ui/Sekcija'

/**
 * Enotna glava podstrani. Zgornji zrak je razmik od plavajoče navigacije (fiksen),
 * spodnji sledi ritmu sekcij, izpeljanemu iz višine zaslona (glej --zrak-sekcije-tesno).
 * Oboje je na treh četrtinah prvotne mere — glava je bila prezračna.
 */
export function GlavaStrani({
  nadnaslov,
  naslov,
  uvod,
  otrok,
}: {
  nadnaslov: string
  naslov: string
  uvod?: string
  otrok?: ReactNode
}) {
  return (
    <div className="podlaga-krem pb-[calc(var(--zrak-sekcije-tesno)*0.75)] pt-27 sm:pt-33">
      <Vsebnik>
        <p className="nadnaslov mb-5">{nadnaslov}</p>
        <h1 className="max-w-3xl text-h1">{naslov}</h1>
        {uvod && <p className="mt-6 max-w-2xl text-uvod leading-relaxed text-tiho">{uvod}</p>}
        {otrok && <div className="mt-9">{otrok}</div>}
      </Vsebnik>
    </div>
  )
}
