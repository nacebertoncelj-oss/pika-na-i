'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'

export type Vrstica = { naslov: string; vsebina: ReactNode }

export function Harmonika({ vrstice, privzetoOdprta = 0 }: { vrstice: Vrstica[]; privzetoOdprta?: number | null }) {
  const [odprta, nastaviOdprto] = useState<number | null>(privzetoOdprta)
  const mirno = useReducedMotion()
  const id = useId()

  return (
    <div className="divide-y divide-travertin/45 border-y border-travertin/45">
      {vrstice.map((vrstica, i) => {
        const jeOdprta = odprta === i
        return (
          <div key={vrstica.naslov}>
            <h3>
              <button
                type="button"
                aria-expanded={jeOdprta}
                aria-controls={`${id}-${i}`}
                onClick={() => nastaviOdprto(jeOdprta ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-besedilo"
              >
                <span className="font-sans text-uvod font-oznaka leading-snug">{vrstica.naslov}</span>
                <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-travertin/60 transition-colors duration-300 group-hover:border-rjava/50">
                  <span className="absolute h-px w-3 bg-current" />
                  <span
                    className={`absolute h-3 w-px bg-current transition-transform duration-300 ease-mehko ${jeOdprta ? 'scale-y-0' : ''}`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {jeOdprta && (
                <motion.div
                  id={`${id}-${i}`}
                  initial={mirno ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={mirno ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-2xl pb-8 pr-12 text-telo leading-relaxed text-tiho">
                    {vrstica.vsebina}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
