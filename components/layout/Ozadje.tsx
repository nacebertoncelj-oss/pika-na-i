'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

import { SkritiObok } from '@/components/skrivnost/SkritiObok'

/**
 * Ozadje celotne strani: tanek vzorec lokov iz studia (niše, vrata, obok), pritrjen
 * pod vsebino in s paralakso. Svetle podlage sekcij so polprosojne (glej globals.css),
 * da vzorec preseva ves čas, ne le v heroju. Eden od lokov skriva presenečenje.
 */
export function Ozadje() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Loki />
    </div>
  )
}

const lokPloscica =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='300' viewBox='0 0 220 300'%3E%3Cpath d='M40 280V130a70 70 0 0 1 140 0v150' fill='none' stroke='%23cabfae' stroke-width='1.1'/%3E%3Ccircle cx='110' cy='45' r='2' fill='%23b09266'/%3E%3C/svg%3E\")"

function Loki() {
  const { scrollY } = useScroll()
  const mirno = useReducedMotion()
  // Vzorec drsi na tretjino hitrosti vsebine — dovolj, da se čuti globina, ne dovolj, da moti.
  const y = useTransform(scrollY, (v) => (mirno ? 0 : -v * 0.35))
  // Vzorec je poln v glavi vsake strani (hero in glava podstrani), nato ga ob drsenju zadušimo,
  // da ne tekmuje z besedilom in karticami v vsebini.
  const prosojnost = useTransform(scrollY, (v) => {
    // Ob hidraciji je vrednost drsenja lahko še nedoločena — brez varovalke pride NaN.
    const polovica = (typeof window === 'undefined' ? 800 : window.innerHeight || 800) * 0.5
    const t = Math.min(1, Math.max(0, (v || 0) / polovica))
    return 0.6 - t * 0.38
  })

  return (
    <>
      {/*
        Plast se začne 100 vh nad zaslonom (zaloga za odboj ob drsenju), `backgroundPosition`
        pa to izniči in mrežo ploščic prisloni na DESNI rob, zato je ob prihodu na vsaki napravi
        v zgornjem desnem kotu cel lok — skrivni lok (SkritiObok) je vedno prvi z desne na vrhu.
      */}
      <motion.div
        style={{ y, opacity: prosojnost, backgroundImage: lokPloscica, backgroundSize: '220px 300px', backgroundPosition: 'right 0 top 100vh' }}
        className="absolute inset-x-0 -top-[100vh] h-[400vh]"
      >
        <SkritiObok />
      </motion.div>
      {/* Sredinska vinjeta, da besedilo v sredini stoji na mirnejši podlagi. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,var(--color-krem)_0%,transparent_75%)]" />
    </>
  )
}
