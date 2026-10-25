'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { Puscica } from '@/components/ui/Gumb'
import { povezavaRezervacije, type KatalogVnos } from '@/lib/storitve'
import { studio } from '@/lib/vsebina'

import { RAZVRSTITVE, type Razvrstitev } from './skupno'

/* Drobni gradniki, ki jih uporabljata obe različici kataloga. */

export function Iskalnik({
  vrednost,
  nastavi,
  samoFokus = false,
  className = '',
}: {
  vrednost: string
  nastavi: (v: string) => void
  /** Ob prikazu takoj prestavi kazalec v polje (za iskanje, ki se razpre na klik). */
  samoFokus?: boolean
  className?: string
}) {
  return (
    <label className={`relative block ${className}`}>
      <span className="sr-only">Išči storitev</span>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-tiho"
      >
        <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M13.5 13.5 17 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        autoFocus={samoFokus}
        value={vrednost}
        onChange={(e) => nastavi(e.target.value)}
        placeholder="Išči: obrvi, biab, pedikura …"
        autoComplete="off"
        className="h-12 w-full rounded-full border border-travertin/50 bg-bela pl-11 pr-10 text-telo placeholder:text-tiho/70 focus:border-rjava/50 focus:outline-none"
      />
      {vrednost && (
        <button
          type="button"
          onClick={() => nastavi('')}
          aria-label="Počisti iskanje"
          className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-tiho hover:bg-krem-topla hover:text-besedilo"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-4">
            <path d="m6 6 8 8M14 6l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </label>
  )
}

export function IzbiraRazvrstitve({
  vrednost,
  nastavi,
  className = '',
}: {
  vrednost: Razvrstitev
  nastavi: (v: Razvrstitev) => void
  className?: string
}) {
  return (
    <label className={`relative inline-flex items-center ${className}`}>
      <span className="sr-only">Razvrsti</span>
      <select
        value={vrednost}
        onChange={(e) => nastavi(e.target.value as Razvrstitev)}
        className="h-11 w-full cursor-pointer appearance-none rounded-full border border-travertin/50 bg-bela pl-4 pr-10 text-malo text-besedilo focus:border-rjava/50 focus:outline-none sm:w-auto"
      >
        {RAZVRSTITVE.map((r) => (
          <option key={r.kljuc} value={r.kljuc}>
            {r.ime}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-4 size-3.5 text-tiho"
      >
        <path d="m5 8 5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </label>
  )
}

export function GumbRezerviraj({
  id,
  majhen = false,
  tih = false,
  className = '',
}: {
  id: number
  majhen?: boolean
  /** Obrobljen, brez polnila — za telefon, kjer polni gumb v vsaki vrstici preglasi seznam. */
  tih?: boolean
  className?: string
}) {
  return (
    <a
      href={povezavaRezervacije(studio.lime, id)}
      target="_blank"
      rel="noopener"
      className={[
        'group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans font-oznaka transition-all duration-300 ease-mehko',
        tih
          ? 'border border-rjava/25 text-besedilo hover:border-rjava/60 hover:bg-krem-topla'
          : 'bg-rjava text-krem hover:bg-rjava-temna',
        majhen ? (tih ? 'h-9 px-4 text-malo' : 'h-10 px-4 text-malo') : 'h-11 px-5 text-nav',
        className,
      ].join(' ')}
    >
      Rezerviraj
      <Puscica className="size-3.5" />
    </a>
  )
}

/** Razprt opis storitve — enak v obeh različicah. */
export function OpisStoritve({ storitev, odprt }: { storitev: KatalogVnos; odprt: boolean }) {
  const mirno = useReducedMotion()
  return (
    <AnimatePresence initial={false}>
      {odprt && (
        <motion.div
          initial={mirno ? false : { height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={mirno ? undefined : { height: 0, opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="space-y-2.5 pt-3 text-malo leading-relaxed text-tiho">
            {storitev.opis.map((odstavek, i) => (
              <p key={i}>{odstavek}</p>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function NiZadetkov({ ponastavi }: { ponastavi: () => void }) {
  return (
    <div className="obrobljena-kartica px-6 py-14 text-center">
      <p className="text-h3">Nič ne ustreza.</p>
      <p className="mt-3 text-telo text-tiho">Poskusite z drugo besedo ali počistite filtre.</p>
      <button
        type="button"
        onClick={ponastavi}
        className="mt-6 inline-flex h-11 items-center rounded-full border border-rjava/25 px-5 text-nav font-oznaka hover:bg-krem-topla"
      >
        Počisti filtre
      </button>
    </div>
  )
}

/** Čip za hitro filtriranje po skupini (telefon). */
export function Cip({
  izbran,
  onClick,
  children,
}: {
  izbran: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={izbran}
      onClick={onClick}
      className={`h-9 shrink-0 whitespace-nowrap rounded-full border px-3 text-base transition-colors ${
        izbran
          ? 'border-rjava bg-rjava text-krem'
          : 'border-travertin/50 bg-bela text-besedilo/80 hover:border-travertin'
      }`}
    >
      {children}
    </button>
  )
}
