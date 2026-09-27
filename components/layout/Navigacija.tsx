'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'

import { Logotip } from '@/components/layout/Logotip'
import { Puscica } from '@/components/ui/Gumb'
import { studio } from '@/lib/vsebina'

import { GumbMenija, MobilniMeni, jeAktivna, povezave, useDrsenje, useMeni } from './navigacija/skupno'

/**
 * Navigacija »Otok«: trije ločeni plavajoči elementi. Logotip v svetli kapsuli levo, temna kapsula
 * s povezavami na sredini (aktivna dobi svetlo ploščico, ki drsi), zlat gumb desno.
 * Ker je gumb za rezervacijo že v kotu, hero ne rabi drugega para gumbov.
 */
export function Navigacija() {
  const { meniOdprt, nastaviMeni, pot } = useMeni()
  const { pritrjena, skrita } = useDrsenje(meniOdprt)
  const mirno = useReducedMotion()

  const kapsula = [
    'rounded-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ease-mehko',
    pritrjena ? 'border-travertin/45 bg-krem/85 shadow-plavajoce' : 'border-travertin/35 bg-krem/60 shadow-dvig',
  ].join(' ')

  return (
    <>
      <motion.header
        animate={{ y: skrita && !mirno ? -120 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5"
      >
        <nav aria-label="Glavna navigacija" className="relative flex items-center justify-between">
          <div className={`flex h-12 items-center px-5 ${kapsula}`}>
            <Logotip znak="kratek" visina="1.5rem" />
          </div>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full bg-rjava p-1.5 shadow-plavajoce lg:flex">
            {povezave.map(({ naslov, pot: cilj }) => {
              const aktivna = jeAktivna(pot, cilj)
              return (
                <li key={cilj} className="relative">
                  {aktivna && (
                    <motion.span
                      layoutId="otok-ploscica"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-krem"
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                  <Link
                    href={cilj}
                    aria-current={aktivna ? 'page' : undefined}
                    className={[
                      'relative block whitespace-nowrap rounded-full px-3.5 py-2 text-nav font-oznaka transition-colors duration-300 xl:px-4',
                      aktivna ? 'text-besedilo' : 'text-krem/70 hover:text-krem',
                    ].join(' ')}
                  >
                    {naslov}
                  </Link>
                </li>
              )
            })}
          </ul>

          <Link
            href={studio.lime}
            target="_blank"
            rel="noopener"
            className="group hidden h-12 items-center gap-2.5 rounded-full bg-zlato px-6 text-nav font-oznaka text-rjava-temna shadow-plavajoce transition-all duration-300 ease-mehko hover:bg-zlato-svetlo lg:flex"
          >
            Rezerviraj termin
            <Puscica />
          </Link>

          <GumbMenija
            odprt={meniOdprt}
            onClick={() => nastaviMeni((v) => !v)}
            className={`${kapsula} lg:hidden`}
          />
        </nav>
      </motion.header>

      <MobilniMeni odprt={meniOdprt} />
    </>
  )
}
