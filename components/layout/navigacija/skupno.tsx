'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useEffect, useRef, useState, type Ref } from 'react'

import { Gumb } from '@/components/ui/Gumb'
import { studio } from '@/lib/vsebina'

export const povezave = [
  { naslov: 'Domov', pot: '/' },
  { naslov: 'Storitve', pot: '/storitve' },
  { naslov: 'O nas', pot: '/o-nas' },
  { naslov: 'Kako do nas', pot: '/kako-do-nas' },
  { naslov: 'Vprašanja', pot: '/pogosta-vprasanja' },
]

export function jeAktivna(pot: string, cilj: string) {
  if (cilj === '/') return pot === '/'
  return pot === cilj || pot.startsWith(`${cilj}/`)
}

/**
 * Vedenje navigacije: po 24 px drsenja se »pritrdi« (dobi podlago),
 * navzdol se skrije, navzgor takoj vrne — palec je takrat na poti do navigacije.
 */
export function useDrsenje(meniOdprt: boolean) {
  const { scrollY } = useScroll()
  const [pritrjena, nastaviPritrjeno] = useState(false)
  const [skrita, nastaviSkrito] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prej = scrollY.getPrevious() ?? 0
    nastaviPritrjeno(y > 24)
    nastaviSkrito(y > 320 && y > prej && !meniOdprt)
  })

  return { pritrjena, skrita }
}

/**
 * Meni se zapre ob menjavi strani, s tipko Escape in ko zaslon postane širok. Dokler je odprt,
 * zaklene drsenje, vsebina pod njim ni dosegljiva s tipkovnico, fokus pa gre v meni in ob
 * zaprtju z Escape nazaj na gumb.
 */
export function useMeni() {
  const [meniOdprt, nastaviMeni] = useState(false)
  const gumb = useRef<HTMLButtonElement>(null)
  const pot = usePathname()
  const [prejsnjaPot, nastaviPrejsnjoPot] = useState(pot)
  if (pot !== prejsnjaPot) {
    nastaviPrejsnjoPot(pot)
    nastaviMeni(false)
  }

  useEffect(() => {
    document.body.style.overflow = meniOdprt ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [meniOdprt])

  useEffect(() => {
    if (!meniOdprt) return

    const ozadje = document.querySelectorAll<HTMLElement>('main, footer, a[href="#vsebina"]')
    ozadje.forEach((el) => {
      el.inert = true
    })
    document.querySelector<HTMLElement>('#mobilni-meni a')?.focus()

    const naTipko = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      nastaviMeni(false)
      gumb.current?.focus()
    }
    // Na širokem zaslonu menija ni (`lg:hidden`); brez tega bi stran pod njim ostala zaklenjena.
    const siroko = window.matchMedia('(min-width: 64rem)')
    const naSirino = () => {
      if (siroko.matches) nastaviMeni(false)
    }
    window.addEventListener('keydown', naTipko)
    siroko.addEventListener('change', naSirino)
    return () => {
      ozadje.forEach((el) => {
        el.inert = false
      })
      window.removeEventListener('keydown', naTipko)
      siroko.removeEventListener('change', naSirino)
    }
  }, [meniOdprt])

  return { meniOdprt, nastaviMeni, pot, gumb }
}

export function GumbMenija({
  odprt,
  onClick,
  ref,
  className = '',
}: {
  odprt: boolean
  onClick: () => void
  ref: Ref<HTMLButtonElement>
  className?: string
}) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={odprt}
      aria-controls="mobilni-meni"
      className={`flex size-12 shrink-0 items-center justify-center ${className}`}
    >
      <span className="sr-only">{odprt ? 'Zapri meni' : 'Odpri meni'}</span>
      <span aria-hidden="true" className="relative block h-3 w-4.5">
        <span
          className={`absolute inset-x-0 top-0 h-[1.5px] bg-besedilo transition-transform duration-300 ease-mehko ${odprt ? 'translate-y-[5.25px] rotate-45' : ''}`}
        />
        <span
          className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-besedilo transition-transform duration-300 ease-mehko ${odprt ? '-translate-y-[5.25px] -rotate-45' : ''}`}
        />
      </span>
    </button>
  )
}

/** Celozaslonski meni za ozke zaslone. */
export function MobilniMeni({ odprt, pot }: { odprt: boolean; pot: string }) {
  const mirno = useReducedMotion()

  return (
    <AnimatePresence>
      {odprt && (
        <motion.nav
          id="mobilni-meni"
          aria-label="Meni"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: mirno ? 0 : 0.3 }}
          // `transform-gpu`: meni ostane na svoji plasti tudi po koncu prehoda, sicer WebKit na
          // iPhonu ob odstranitvi plasti za en okvir pokaže stran pod njim (utrip).
          className="fixed inset-0 z-40 transform-gpu overflow-y-auto bg-krem px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-24 lg:hidden"
        >
          <ul className="flex flex-col">
            {povezave.map(({ naslov, pot: cilj }, i) => (
              <motion.li
                key={cilj}
                initial={mirno ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-travertin/40"
              >
                <Link
                  href={cilj}
                  aria-current={jeAktivna(pot, cilj) ? 'page' : undefined}
                  className="block py-5 font-naslov text-3xl font-naslovna"
                >
                  {naslov}
                </Link>
              </motion.li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3">
            <Gumb href={studio.lime} target="_blank" rel="noopener" velikost="velik" puscica>
              Rezerviraj termin
            </Gumb>
            <Gumb href={`tel:${studio.telefonKlic}`} videz="obrobljeni" velikost="velik">
              {studio.telefon}
            </Gumb>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
