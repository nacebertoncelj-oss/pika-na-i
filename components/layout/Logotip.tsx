import Link from 'next/link'

/**
 * Uradni logotip studia iz `Pika_na_i_official_logo.ai`.
 *
 * Izrisan je kot CSS maska, ne kot `<img>`, da prevzame barvo besedila — isti
 * datoteki tako delujeta na kremni in na temni podlagi, brez svetle različice.
 */
const znaki = {
  kratek: { datoteka: '/logo/logo-kratek.svg', razmerje: 161.5 / 54.5 },
  kratekStudio: { datoteka: '/logo/logo-kratek-studio.svg', razmerje: 161.5 / 93 },
  poln: { datoteka: '/logo/logo-poln.svg', razmerje: 289.5 / 54 },
  polnStudio: { datoteka: '/logo/logo-poln-studio.svg', razmerje: 289.5 / 93 },
} as const

export type Znak = keyof typeof znaki

export function Logotip({
  znak = 'kratek',
  visina = '1.6rem',
  className = '',
}: {
  znak?: Znak
  /** Višina znaka; širina sledi razmerju izvirnika. */
  visina?: string
  className?: string
}) {
  const { datoteka, razmerje } = znaki[znak]

  return (
    <Link href="/" aria-label="Pika na i — domov" className={`group inline-block ${className}`}>
      <span
        role="img"
        aria-hidden="true"
        className="block bg-current transition-opacity duration-300 group-hover:opacity-70"
        style={{
          height: visina,
          aspectRatio: String(razmerje),
          maskImage: `url(${datoteka})`,
          WebkitMaskImage: `url(${datoteka})`,
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskPosition: 'left center',
          WebkitMaskPosition: 'left center',
        }}
      />
    </Link>
  )
}
