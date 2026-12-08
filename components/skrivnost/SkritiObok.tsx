'use client'

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'

import { skrivnost } from '@/lib/vsebina'

/*
  Skrivnost za Piko in dedka. Prvi lok z desne na vrhu ozadja je skrivni: z dolgim pritiskom nanj zraste
  v fotografijo dedka in njenega fanta med gradnjo pravega oboka v studiu.

  Lok sam je nevidna oznaka v plasti ozadja (ozadje je pod vsebino in ne prejema
  dotikov), zato pritisk prestrežemo na dokumentu in geometrijsko preverimo, ali je
  padel v obliko loka. Med držanjem se lok zlato nariše (DRZANJE ms); ko je narisan,
  se začne prelivanje. Če se prst premakne ali spusti prej, se zlato umakne. Dolg
  pritisk je edina kretnja, ki na telefonu ni ne drsenje ne klik — nihče je ne sproži
  po nesreči, Pika pa je ne more zgrešiti.

  Prelivanje v treh korakih, napredek p:
    0→1 obris loka zraste do oboka na fotografiji (fotografije še ni),
    1→2 v obrisu se prelije del slike z obokom,
    2→3 še vse okoli, obris zbledi, pride stavek.
*/

/* Ploščica ozadja je 220 × 300 px; lok v njej sega od x 40 do 180 in od y 60 do 280 (polkrog r = 70). */
const PLOSCICA = { sirina: 220, visina: 300 }
const LOK = { x: 40, y: 60, sirina: 140, visina: 220 }
/* Skrivni je prvi lok z desne v zgornji vrsti (mreža je prislonjena na desni rob, glej Ozadje.tsx). */
const SKRIVNI = { vrsta: 0 }
/* Dolžina pritiska in koliko se prst sme premakniti, da še šteje za držanje. */
const DRZANJE = 800
const MIROVANJE = 12

/* Fotografija je 1200 × 1600 in se prikaže čez cel zaslon (cover, težišče 35 % od vrha). */
const FOTO = { sirina: 1200, visina: 1600, tezisceY: 0.35 }
/* Obok na fotografiji: levo 385, vrh 545, širina 520 (polkrog r = 260), navzdol do roba slike. */
const OBOK_NA_FOTO = { x: 385, y: 545, sirina: 520, visina: 1600 - 545 }

const PREHOD = [0.16, 1, 0.3, 1] as const
const KORAKI = 3

type Okvir = { x: number; y: number; w: number; h: number }
type Faza = 'obok' | 'fotografija' | 'besedilo'

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const omeji = (t: number) => Math.min(1, Math.max(0, t))
const okvirIz = (r: DOMRect): Okvir => ({ x: r.left, y: r.top, w: r.width, h: r.height })

/** Pot loka (pravokotnik s polkrožnim vrhom) za dani okvir. */
function potLoka(o: Okvir) {
  const r = o.w / 2
  return `M${o.x} ${o.y + o.h} V${o.y + r} A${r} ${r} 0 0 1 ${o.x + o.w} ${o.y + r} V${o.y + o.h}`
}

/** Kje na zaslonu je obok fotografije, ko je ta razpeta čez cel zaslon. */
function ciljniOkvir(W: number, H: number): Okvir {
  const k = Math.max(W / FOTO.sirina, H / FOTO.visina)
  const ox = (W - FOTO.sirina * k) / 2
  const oy = (H - FOTO.visina * k) * FOTO.tezisceY
  return {
    x: ox + OBOK_NA_FOTO.x * k,
    y: oy + OBOK_NA_FOTO.y * k,
    w: OBOK_NA_FOTO.sirina * k,
    h: OBOK_NA_FOTO.visina * k,
  }
}

/** Je točka znotraj loka? */
function vLoku(o: Okvir, px: number, py: number) {
  const r = o.w / 2
  if (px < o.x || px > o.x + o.w || py > o.y + o.h) return false
  if (py >= o.y + r) return true
  const dx = px - (o.x + r)
  const dy = py - (o.y + r)
  return dx * dx + dy * dy <= r * r
}

export function SkritiObok() {
  const oznaka = useRef<HTMLDivElement>(null)
  // Portal šele na odjemalcu (na strežniku in ob hidraciji false).
  const pripravljen = useSyncExternalStore(() => () => {}, () => true, () => false)
  const [drzanje, nastaviDrzanje] = useState<Okvir | null>(null)
  const [zacetek, nastaviZacetek] = useState<Okvir | null>(null)

  // Fotografijo naložimo vnaprej, da ob sprožitvi ni praznega okna.
  useEffect(() => {
    const slika = new window.Image()
    slika.src = skrivnost.slika
  }, [])

  useEffect(() => {
    if (zacetek) return
    let kazalec: number | null = null
    let izhodisce = { x: 0, y: 0 }
    let casovnik: ReturnType<typeof setTimeout> | undefined

    const opusti = () => {
      clearTimeout(casovnik)
      kazalec = null
      nastaviDrzanje(null)
    }

    const naPritisk = (e: PointerEvent) => {
      const el = oznaka.current
      if (!el || kazalec !== null || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return
      const tarca = e.target instanceof Element ? e.target : null
      if (tarca?.closest('a, button, input, textarea, select, label, [role="button"], #mobilni-meni')) return
      const okvir = okvirIz(el.getBoundingClientRect())
      if (!vLoku(okvir, e.clientX, e.clientY)) return
      kazalec = e.pointerId
      izhodisce = { x: e.clientX, y: e.clientY }
      nastaviDrzanje(okvir)
      casovnik = setTimeout(() => {
        kazalec = null
        nastaviDrzanje(null)
        nastaviZacetek(okvir)
      }, DRZANJE)
    }
    const naPremik = (e: PointerEvent) => {
      if (e.pointerId !== kazalec) return
      if (Math.hypot(e.clientX - izhodisce.x, e.clientY - izhodisce.y) > MIROVANJE) opusti()
    }
    const naSpust = (e: PointerEvent) => {
      if (e.pointerId === kazalec) opusti()
    }

    document.addEventListener('pointerdown', naPritisk)
    document.addEventListener('pointermove', naPremik)
    document.addEventListener('pointerup', naSpust)
    document.addEventListener('pointercancel', naSpust)
    return () => {
      clearTimeout(casovnik)
      document.removeEventListener('pointerdown', naPritisk)
      document.removeEventListener('pointermove', naPremik)
      document.removeEventListener('pointerup', naSpust)
      document.removeEventListener('pointercancel', naSpust)
    }
  }, [zacetek])

  return (
    <>
      <div
        ref={oznaka}
        aria-hidden="true"
        className="absolute"
        style={{
          right: PLOSCICA.sirina - LOK.x - LOK.sirina,
          top: `calc(100vh + ${SKRIVNI.vrsta * PLOSCICA.visina + LOK.y}px)`,
          width: LOK.sirina,
          height: LOK.visina,
        }}
      />
      {pripravljen &&
        createPortal(
          <>
            <AnimatePresence>{drzanje && <ZlatoDrzanje okvir={drzanje} />}</AnimatePresence>
            <AnimatePresence>
              {zacetek && <Razodetje zacetek={zacetek} zapri={() => nastaviZacetek(null)} />}
            </AnimatePresence>
          </>,
          document.body,
        )}
    </>
  )
}

/** Med držanjem se lok od stebrov do vrha nariše zlato; ob prezgodnjem spustu se umakne. */
function ZlatoDrzanje({ okvir }: { okvir: Okvir }) {
  return (
    <svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-90 size-full">
      <motion.path
        d={potLoka(okvir)}
        fill="none"
        stroke="var(--color-zlato)"
        strokeWidth={1.75}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        initial={{ strokeDashoffset: 1, opacity: 0.9 }}
        animate={{ strokeDashoffset: 0, transition: { duration: DRZANJE / 1000, ease: 'linear' } }}
        exit={{ opacity: 0, transition: { duration: 0.25 } }}
      />
    </svg>
  )
}

function Razodetje({ zacetek, zapri }: { zacetek: Okvir; zapri: () => void }) {
  const mirno = useReducedMotion()
  const [velikost, nastaviVelikost] = useState(() => ({ W: window.innerWidth, H: window.innerHeight }))
  const [animiranaFaza, nastaviFazo] = useState<Faza>('obok')
  // Ob zmanjšanem gibanju gremo naravnost na besedilo.
  const faza: Faza = mirno ? 'besedilo' : animiranaFaza
  const p = useMotionValue(0)

  const cilj = ciljniOkvir(velikost.W, velikost.H)
  // Geometrija v ref-u, da jo pretvorbe napredka berejo vedno svežo (tudi po spremembi velikosti).
  const geo = useRef({ zacetek, cilj, ...velikost })
  useLayoutEffect(() => {
    geo.current = { zacetek, cilj, ...velikost }
  })

  /** Okvir loka ob napredku t: zraste do oboka, obstane, nato se razpre čez zaslon. */
  const okvir = (t: number): Okvir => {
    const { zacetek, cilj, W, H } = geo.current
    if (t <= 1) return { x: lerp(zacetek.x, cilj.x, t), y: lerp(zacetek.y, cilj.y, t), w: lerp(zacetek.w, cilj.w, t), h: lerp(zacetek.h, cilj.h, t) }
    const u = omeji(t - (KORAKI - 1))
    return { x: lerp(cilj.x, 0, u), y: lerp(cilj.y, 0, u), w: lerp(cilj.w, W, u), h: lerp(cilj.h, H, u) }
  }

  const izrez = useTransform(p, (t) => {
    const { W, H, cilj } = geo.current
    const o = okvir(t)
    const r = t <= KORAKI - 1 ? o.w / 2 : lerp(cilj.w / 2, 0, omeji(t - (KORAKI - 1)))
    return `inset(${o.y}px ${W - o.x - o.w}px ${H - o.y - o.h}px ${o.x}px round ${r}px ${r}px 0 0)`
  })
  /* Fotografija se v obrisu prikaže šele v drugem koraku, ko obris že stoji na oboku. */
  const prosojnostFoto = useTransform(p, (t) => omeji(t - 1))
  /* Obris raste z lokom in ob razprtju zbledi. */
  const obris = useTransform(p, (t) => potLoka(okvir(t)))
  const prosojnostObrisa = useTransform(p, (t) => (t <= KORAKI - 1 ? 1 : omeji(1 - (t - (KORAKI - 1)) * 2.5)))

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    if (mirno) {
      p.jump(KORAKI)
      return () => {
        document.body.style.overflow = ''
      }
    }
    let ustavi = () => {}
    const korak = (do_: number, trajanje: number, zamik: number) => {
      const a = animate(p, do_, { duration: trajanje, ease: PREHOD, delay: zamik })
      ustavi = () => a.stop()
      return a
    }
    korak(1, 1.4, 0)
      .then(() => korak(2, 1.2, 0.2))
      .then(() => {
        nastaviFazo('fotografija')
        return korak(3, 0.9, 0.35)
      })
      .then(() => nastaviFazo('besedilo'))
    return () => {
      ustavi()
      document.body.style.overflow = ''
    }
  }, [mirno, p])

  useEffect(() => {
    const naVelikost = () => nastaviVelikost({ W: window.innerWidth, H: window.innerHeight })
    const naTipko = (e: KeyboardEvent) => {
      if (e.key === 'Escape') zapri()
    }
    window.addEventListener('resize', naVelikost)
    window.addEventListener('keydown', naTipko)
    return () => {
      window.removeEventListener('resize', naVelikost)
      window.removeEventListener('keydown', naTipko)
    }
  }, [zapri])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={skrivnost.stavek}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="fixed inset-0 z-100"
    >
      <motion.div style={{ clipPath: izrez }} className="absolute inset-0">
        <motion.div style={{ opacity: prosojnostFoto }} className="absolute inset-0">
          {/* Navadna <img>: isti URL kot prednaloženi, brez Next-ove optimizacije med animacijo. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={skrivnost.slika}
            alt={skrivnost.alt}
            className="size-full object-cover"
            style={{ objectPosition: `50% ${FOTO.tezisceY * 100}%` }}
          />
        </motion.div>
      </motion.div>

      <motion.svg aria-hidden="true" style={{ opacity: prosojnostObrisa }} className="pointer-events-none absolute inset-0 size-full">
        <motion.path d={obris} fill="none" stroke="var(--color-zlato)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </motion.svg>

      <AnimatePresence>
        {faza !== 'obok' && (
          <motion.button
            key="zapri"
            type="button"
            onClick={zapri}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: PREHOD }}
            className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-full border border-krem/30 bg-krem/85 text-besedilo shadow-plavajoce backdrop-blur-xl transition-colors hover:bg-krem sm:right-6 sm:top-5"
          >
            <span className="sr-only">Zapri</span>
            <span aria-hidden="true" className="relative block h-3 w-4.5">
              <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rotate-45 bg-besedilo" />
              <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 -rotate-45 bg-besedilo" />
            </span>
          </motion.button>
        )}

        {faza === 'besedilo' && (
          <motion.div
            key="besedilo"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: PREHOD }}
            className="absolute inset-x-0 bottom-0 bg-linear-to-t from-rjava-temna/90 via-rjava-temna/55 to-transparent px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-32 text-krem sm:px-10 sm:pb-12"
          >
            <h2 className="mx-auto max-w-2xl text-balance text-h2-mala text-krem">{skrivnost.stavek}</h2>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
