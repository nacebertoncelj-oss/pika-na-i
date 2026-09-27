import type { ReactNode } from 'react'

type Podlaga = 'krem' | 'topla' | 'pesek' | 'temna'

/*
  Svetle podlage so razredi iz globals.css, ne Tailwind barve: so polprosojne,
  da vzorec lokov v ozadju preseva. Temna ostane vedno polna.
*/
const podlage: Record<Podlaga, string> = {
  krem: 'podlaga-krem text-besedilo',
  topla: 'podlaga-topla text-besedilo',
  pesek: 'podlaga-pesek text-besedilo',
  temna: 'bg-rjava text-krem',
}

export function Sekcija({
  children,
  podlaga = 'krem',
  id,
  tesno = false,
  className = '',
}: {
  children: ReactNode
  podlaga?: Podlaga
  id?: string
  /** Manj navpičnega zraka — za sekcije, ki se navezujejo na prejšnjo. */
  tesno?: boolean
  className?: string
}) {
  return (
    <section
      id={id}
      className={['relative isolate', podlage[podlaga], tesno ? 'sekcija-zrak-tesno' : 'sekcija-zrak', className].join(' ')}
    >
      {children}
    </section>
  )
}

export function Vsebnik({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function GlavaSekcije({
  nadnaslov,
  naslov,
  uvod,
  sredinsko = true,
  svetlo = false,
}: {
  nadnaslov?: string
  naslov: string
  uvod?: string
  sredinsko?: boolean
  svetlo?: boolean
}) {
  return (
    <div className={sredinsko ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {nadnaslov && (
        <p className={`nadnaslov mb-5 ${svetlo ? 'text-krem/55' : ''}`}>{nadnaslov}</p>
      )}
      <h2 className="text-h2">{naslov}</h2>
      {uvod && (
        <p className={`mt-6 text-uvod leading-relaxed ${svetlo ? 'text-krem/70' : 'text-tiho'}`}>
          {uvod}
        </p>
      )}
    </div>
  )
}
