import Image from 'next/image'

import { Razkrij } from '@/components/ui/Razkrij'
import { galerija } from '@/lib/vsebina'

/**
 * Tih vizualni predah brez naslova.
 *
 * En velik kvadrat in štirje mali se natanko zložijo v mrežo 4 × 2 — zato je
 * postavitev vezana na pet fotografij. Ob drugem številu prilagodi razporeditev.
 */
export function Galerija() {
  const [velika, ...male] = galerija

  return (
    <section aria-label="Utrinki iz studia" className="podlaga-krem py-3 sm:py-4">
      <Razkrij odmik={28}>
        <ul className="grid grid-cols-2 gap-2 px-2 sm:grid-cols-4 sm:gap-3 sm:px-3">
          <li className="relative col-span-2 row-span-2 aspect-square overflow-hidden rounded-slika bg-pesek">
            <Slika slika={velika} velika />
          </li>

          {male.map((slika) => (
            <li key={slika.src} className="relative aspect-square overflow-hidden rounded-slika bg-pesek">
              <Slika slika={slika} />
            </li>
          ))}
        </ul>
      </Razkrij>
    </section>
  )
}

function Slika({ slika, velika = false }: { slika: { src: string; alt: string }; velika?: boolean }) {
  return (
    <Image
      src={slika.src}
      alt={slika.alt}
      fill
      sizes={velika ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'}
      className="object-cover transition-transform duration-[1.4s] ease-mehko hover:scale-105"
    />
  )
}
