'use client'

import Link from 'next/link'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'

import { Puscica } from '@/components/ui/Gumb'
import { studio } from '@/lib/vsebina'

/**
 * Stalna akcijska vrstica na mobilnem. Brief določa dve stalni akciji —
 * rezervacijo in pot do studia. Pokaže se šele, ko obiskovalka odscrolla mimo
 * heroja, kjer sta gumba že na voljo.
 */
export function AkcijskaVrstica() {
  const { scrollY } = useScroll()
  const [vidna, nastaviVidno] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => nastaviVidno(y > 620))

  return (
    <motion.div
      aria-hidden={!vidna}
      initial={false}
      animate={{ y: vidna ? 0 : 130 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="flex items-center gap-2 rounded-full border border-travertin/40 bg-krem/85 p-2 shadow-plavajoce backdrop-blur-xl">
        <Link
          href="/kako-do-nas"
          tabIndex={vidna ? undefined : -1}
          className="flex h-12 flex-1 items-center justify-center rounded-full text-nav font-oznaka text-besedilo/75 transition-colors hover:text-besedilo"
        >
          Kako do nas
        </Link>
        <Link
          href={studio.lime}
          target="_blank"
          rel="noopener"
          tabIndex={vidna ? undefined : -1}
          className="group flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-rjava text-nav font-oznaka text-krem"
        >
          Rezerviraj
          <Puscica />
        </Link>
      </div>
    </motion.div>
  )
}
