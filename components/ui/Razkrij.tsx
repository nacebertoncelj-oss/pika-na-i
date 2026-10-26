'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Vsebina se ob prihodu v vidno polje tiho dvigne. Namerno zadržano:
 * publika so ženske med 25 in 60, ki pridejo po informacijo, ne po predstavo.
 */
export function Razkrij({
  children,
  zamik = 0,
  odmik = 20,
  className = '',
}: {
  children: ReactNode
  zamik?: number
  odmik?: number
  className?: string
}) {
  const mirno = useReducedMotion()

  // Strežnik vedno pošlje `opacity:0`. Pri zmanjšanem gibanju mora `animate` ob priklopu
  // ta stil prepisati; navaden div ali `whileInView` z `initial={false}` ga pustita in
  // vsebina ostane skrita (iPhone z vklopljenim Reduce Motion).
  if (mirno) {
    return (
      <motion.div className={className} initial={false} animate={{ opacity: 1, y: 0 }}>
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: odmik }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: zamik, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Isto, a za sezname — vsak otrok pride z majhnim zamikom za prejšnjim. */
export function RazkrijSeznam({
  children,
  zamikMed = 0.08,
  className = '',
}: {
  children: ReactNode[]
  zamikMed?: number
  className?: string
}) {
  return (
    <div className={className}>
      {children.map((otrok, i) => (
        <Razkrij key={i} zamik={i * zamikMed}>
          {otrok}
        </Razkrij>
      ))}
    </div>
  )
}
