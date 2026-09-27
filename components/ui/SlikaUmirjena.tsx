import Image, { type ImageProps } from 'next/image'

/**
 * Fotografija storitve, rahlo umirjena v paleto strani (različica »Topla«). Obdelava
 * živi v globals.css pod `.slika-storitve` in `.slika-storitve-prekrivka` — rešeno na
 * enem mestu, uporabljeno povsod (pregled storitev, cenik).
 */
export function SlikaUmirjena({ className = '', ...slika }: ImageProps & { className?: string }) {
  return (
    <>
      <Image {...slika} alt={slika.alt ?? ''} className={`slika-storitve object-cover ${className}`} />
      <span aria-hidden="true" className="slika-storitve-prekrivka pointer-events-none absolute inset-0" />
    </>
  )
}
