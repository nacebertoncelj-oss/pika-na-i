import Image from 'next/image'

/**
 * Fotografija z ulice z vrisanim namigom, kje se vstopi.
 *
 * Označba je narisana čez fotografijo, ne vžgana vanjo. To je namerno:
 * pri fotografiji za orientacijo je natančnost celotna vrednost, zato naj slikovni
 * zapis ostane nedotaknjen. Če Pika reče »malo bolj levo«, se premakne ena številka.
 *
 * `x` in `y` sta odstotka širine oziroma višine fotografije.
 */
export function FotografijaZOznako({
  src,
  alt,
  oznaka,
}: {
  src: string
  alt: string
  oznaka: { x: number; y: number; napis: string } | null
}) {
  return (
    <figure className="relative overflow-hidden rounded-kartica bg-pesek ring-1 ring-travertin/40">
      <div className="relative aspect-3/2">
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />

        {oznaka && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${oznaka.x}%`, top: `${oznaka.y}%` }}
        >
          <span className="relative block whitespace-nowrap rounded-full bg-rjava px-4 py-2 text-malo text-krem shadow-plavajoce">
            {oznaka.napis}
            {/* Konica, ki kaže natanko na točko. */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-full size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-rjava"
            />
          </span>
        </div>
        )}

        {/* Obroč na sami točki, da oko ne zgreši mesta. */}
        {oznaka && (
          <span
            aria-hidden="true"
            className="absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-krem shadow-dvig"
            style={{ left: `${oznaka.x}%`, top: `${oznaka.y}%` }}
          />
        )}
      </div>
    </figure>
  )
}
