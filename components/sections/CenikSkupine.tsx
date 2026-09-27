'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { SlikaUmirjena } from '@/components/ui/SlikaUmirjena'
import { cenaEur, trajanje, type Storitev } from '@/lib/storitve'

/**
 * Cenik skupine.
 *
 * Ime, trajanje in cena so vedno vidni — stranka pride po ceno in je ne sme iskati
 * za klikom. Opis se razpre le tam, kjer obstaja; pri depilaciji jih na primer ni,
 * zato so tam vrstice mirne in se ne pretvarjajo, da se da kaj odpreti.
 */
export function CenikSkupine({ storitve }: { storitve: Storitev[] }) {
  const [odprta, nastaviOdprto] = useState<number | null>(null)
  const mirno = useReducedMotion()

  return (
    <ul className="divide-y divide-travertin/40 border-y border-travertin/40">
      {storitve.map((storitev) => {
        const imaOpis = storitev.opis.length > 0 || Boolean(storitev.slika)
        const jeOdprta = odprta === storitev.id

        const glava = (
          <div className="flex w-full items-baseline gap-4 py-6 text-left sm:gap-8">
            <div className="min-w-0 flex-1">
              <h3 className="font-sans text-uvod font-oznaka leading-snug">{storitev.ime}</h3>
              <p className="mt-1.5 text-malo text-tiho">{trajanje(storitev.minute)}</p>
            </div>

            <p className="shrink-0 font-sans text-uvod tabular-nums">{cenaEur(storitev.cena)}</p>

            {imaOpis && (
              <span
                aria-hidden="true"
                className="relative flex size-7 shrink-0 translate-y-1 items-center justify-center rounded-full border border-travertin/60 transition-colors duration-300 group-hover:border-rjava/50"
              >
                <span className="absolute h-px w-2.5 bg-current" />
                <span
                  className={`absolute h-2.5 w-px bg-current transition-transform duration-300 ease-mehko ${jeOdprta ? 'scale-y-0' : ''}`}
                />
              </span>
            )}
          </div>
        )

        if (!imaOpis) {
          return (
            <li key={storitev.id} className="px-1">
              {glava}
            </li>
          )
        }

        return (
          <li key={storitev.id} className="px-1">
            <button
              type="button"
              aria-expanded={jeOdprta}
              onClick={() => nastaviOdprto(jeOdprta ? null : storitev.id)}
              className="group w-full cursor-pointer"
            >
              {glava}
            </button>

            <AnimatePresence initial={false}>
              {jeOdprta && (
                <motion.div
                  initial={mirno ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={mirno ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-6 pb-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:gap-10">
                    <div className="space-y-3 text-telo leading-relaxed text-tiho">
                      {storitev.opis.map((odstavek, i) => (
                        <p key={i}>{odstavek}</p>
                      ))}
                    </div>

                    {storitev.slika && (
                      <div className="group relative aspect-4/3 overflow-hidden rounded-mehko bg-pesek sm:aspect-4/5">
                        <SlikaUmirjena src={storitev.slika} alt={storitev.ime} fill sizes="(max-width: 640px) 100vw, 20rem" />
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
