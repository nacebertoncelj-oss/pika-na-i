import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

type Videz = 'polni' | 'obrobljeni' | 'tihi' | 'svetli' | 'obrobljeniSvetli'
type Velikost = 'srednji' | 'velik'

const videzi: Record<Videz, string> = {
  polni:
    'bg-rjava text-krem hover:bg-rjava-temna shadow-dvig hover:shadow-plavajoce',
  obrobljeni:
    'border border-rjava/25 text-besedilo hover:border-rjava/60 hover:bg-krem-topla',
  tihi: 'text-besedilo/80 hover:text-besedilo',
  /* Za temne podlage. */
  svetli: 'bg-krem text-rjava-temna hover:bg-bela shadow-dvig hover:shadow-plavajoce',
  obrobljeniSvetli: 'border border-krem/30 text-krem hover:border-krem/70 hover:bg-krem/10',
}

const velikosti: Record<Velikost, string> = {
  srednji: 'h-11 px-5 text-nav',
  velik: 'h-14 px-7 text-nav',
}

type Lastnosti = {
  children: ReactNode
  videz?: Videz
  velikost?: Velikost
  puscica?: boolean
  className?: string
} & Omit<ComponentProps<typeof Link>, 'className' | 'children'>

export function Gumb({
  children,
  videz = 'polni',
  velikost = 'srednji',
  puscica = false,
  className = '',
  ...ostalo
}: Lastnosti) {
  return (
    <Link
      {...ostalo}
      className={[
        'group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full',
        'font-sans font-oznaka transition-all duration-300 ease-mehko',
        videzi[videz],
        velikosti[velikost],
        className,
      ].join(' ')}
    >
      {children}
      {puscica && <Puscica />}
    </Link>
  )
}

export function Puscica({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`size-4 transition-transform duration-300 ease-mehko group-hover:translate-x-1 ${className}`}
    >
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
