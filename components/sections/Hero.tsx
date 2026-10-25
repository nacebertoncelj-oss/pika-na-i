'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'

import { Gumb, Puscica } from '@/components/ui/Gumb'
import { Vsebnik } from '@/components/ui/Sekcija'
import { hero, studio } from '@/lib/vsebina'

const prehod = { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }

/**
 * Hero je natanko visok kot zaslon ob prihodu (`--zaslon` = 100svh, ne `dvh`): prvi pogled
 * se konča točno na pregibu, in ko se na telefonu skrije vrstica brskalnika, hero ne zraste
 * in ne poskoči. Pas fotografij vzame ves prostor, ki ostane pod besedilom,
 * in se sme tudi stisniti (`min-h-0`), da na nizkem telefonu ne potisne heroja čez rob;
 * `max-h` poskrbi, da na velikem monitorju ne zraste čez mero.
 *
 * Pod naslovom je en sam gumb. Drugi poziv (»Kako do nas«) se je s podnaslovom in
 * gumbom tepel za prostor na 15-palčnem zaslonu, zato je zdaj naslovni čip v desnem
 * spodnjem kotu — tam, kjer bi človek iskal »kje ste«, in ne v nadaljevanju stavka.
 */
export function Hero() {
  const mirno = useReducedMotion()
  const besede = hero.naslov.split(' ')
  const zadnjiZamik = 0.06 + besede.length * 0.05

  // `select-none` + brez touch-callouta: skrivni lok se odpre z dolgim pritiskom, ki bi na
  // telefonu sicer izbral besedilo ali ponudil shranjevanje slike.
  return (
    <section className="relative flex h-(--zaslon) flex-col overflow-hidden pb-8 pt-24 select-none [-webkit-touch-callout:none] sm:pb-10 sm:pt-32 md:pb-24">
      {/* Topel sij za naslovom, da stran ne začne kot ploščata ploskev. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-krem-topla),transparent)]"
      />

      <Vsebnik className="text-center">
        <h1 className="mx-auto max-w-4xl text-h1-velika">
          {besede.map((beseda, i) => (
            <motion.span
              key={`${beseda}-${i}`}
              initial={mirno ? false : { opacity: 0, y: '0.4em' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...prehod, delay: 0.06 + i * 0.05 }}
              className="inline-block whitespace-pre"
            >
              {beseda}
              {i < besede.length - 1 ? ' ' : ''}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={mirno ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...prehod, delay: zadnjiZamik }}
          className="mx-auto mt-4 max-w-xl text-uvod leading-relaxed text-tiho sm:mt-5"
        >
          {hero.podnaslov}
        </motion.p>

        <motion.div
          initial={mirno ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...prehod, delay: zadnjiZamik + 0.08 }}
          className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8"
        >
          <Gumb href={studio.lime} target="_blank" rel="noopener" velikost="velik" puscica>
            Rezerviraj termin
          </Gumb>
          <Gumb href="/kako-do-nas" videz="obrobljeni" velikost="velik">
            Kako do nas
          </Gumb>
        </motion.div>
      </Vsebnik>

      <motion.div
        initial={mirno ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: zadnjiZamik + 0.2 }}
        className="relative mt-6 max-h-[30rem] min-h-0 flex-1 sm:mt-10"
      >
        <PasFotografij />
      </motion.div>

      {/* Drugi poziv: kje smo. Čip v kotu pod pasom, ne tretji element pod naslovom. */}
      <motion.div
        initial={mirno ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...prehod, delay: zadnjiZamik + 0.4 }}
        className="absolute bottom-6 right-5 hidden sm:right-8 md:block"
      >
        <Link
          href="/kako-do-nas"
          className="group flex h-12 items-center gap-3 rounded-full border border-travertin/45 bg-krem/80 pl-4 pr-5 text-malo font-oznaka text-besedilo/80 shadow-dvig backdrop-blur-xl transition-all duration-300 ease-mehko hover:bg-krem hover:text-besedilo hover:shadow-plavajoce"
        >
          <span aria-hidden="true" className="relative flex size-2.5 items-center justify-center">
            <span className="absolute size-2.5 rounded-full bg-zlato/30" />
            <span className="size-1.5 rounded-full bg-zlato" />
          </span>
          <span>
            {studio.naslov}, Kranj
            <span className="text-besedilo/45"> · Kako do nas</span>
          </span>
          <Puscica className="size-3.5" />
        </Link>
      </motion.div>
    </section>
  )
}

function PasFotografij() {
  // Dva enaka niza drug ob drugem: ko se prvi izteče, je drugi natanko na njegovem mestu.
  const niz = [...hero.fotografije, ...hero.fotografije]

  return (
    <div className="absolute inset-0 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)]">
      <ul
        className="pas-drsi flex h-full shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6"
        style={{ '--pas-trajanje': '80s' } as React.CSSProperties}
      >
        {niz.map((fotografija, i) => (
          <li
            key={`${fotografija.src}-${i}`}
            aria-hidden={i >= hero.fotografije.length}
            className="lok group relative h-full w-auto shrink-0 overflow-hidden bg-pesek"
            style={{ aspectRatio: '3 / 4' }}
          >
            <Image
              src={fotografija.src}
              alt={i < hero.fotografije.length ? fotografija.alt : ''}
              fill
              sizes="(max-width: 640px) 60vw, 24rem"
              priority={i < 3}
              className="object-cover transition-transform duration-[1.4s] ease-mehko group-hover:scale-105"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
