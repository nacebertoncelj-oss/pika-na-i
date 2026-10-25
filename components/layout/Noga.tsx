import Link from 'next/link'

import { Logotip } from '@/components/layout/Logotip'
import { Vsebnik } from '@/components/ui/Sekcija'
import { studio } from '@/lib/vsebina'

const hitraNavigacija = [
  { naslov: 'Storitve', pot: '/storitve' },
  { naslov: 'O nas', pot: '/o-nas' },
  { naslov: 'Kako do nas', pot: '/kako-do-nas' },
  { naslov: 'Pogosta vprašanja', pot: '/pogosta-vprasanja' },
]

export function Noga() {
  return (
    <footer className="bg-rjava text-krem">
      <Vsebnik className="sekcija-zrak">
        <div className="flex flex-col gap-10 border-b border-krem/12 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <Logotip znak="polnStudio" visina="3.25rem" />

          <div className="flex items-center gap-3">
            <PovezavaOmrezja href={studio.instagram} naslov="Instagram">
              <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6Zm8.4-11.2a1.55 1.55 0 1 1-3.1 0 1.55 1.55 0 0 1 3.1 0Z" />
            </PovezavaOmrezja>
          </div>
        </div>

        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-5 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-krem/50">
              Studio
            </h2>
            <address className="space-y-1.5 text-telo not-italic leading-relaxed text-krem/75">
              <p>{studio.polnoIme}</p>
              <p>{studio.naslov}</p>
              <p>{studio.posta}</p>
            </address>
          </div>

          <div>
            <h2 className="mb-5 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-krem/50">
              Kontakt
            </h2>
            <ul className="space-y-1.5 text-telo text-krem/75">
              <li>
                <a href={`tel:${studio.telefonKlic}`} className="transition-colors hover:text-krem">
                  {studio.telefon}
                </a>
              </li>
              <li>
                <a href={`mailto:${studio.eposta}`} className="break-all transition-colors hover:text-krem">
                  {studio.eposta}
                </a>
              </li>
              <li>
                <a href={studio.instagram} target="_blank" rel="noopener" className="transition-colors hover:text-krem">
                  {studio.instagramIme}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-5 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-krem/50">
              Naročanje
            </h2>
            <p className="text-telo leading-relaxed text-krem/75">{studio.poDogovoru}</p>
          </div>

          <div>
            <h2 className="mb-5 font-sans text-drobno font-oznaka uppercase tracking-[0.12em] text-krem/50">
              Navigacija
            </h2>
            <ul className="space-y-1.5 text-telo text-krem/75">
              {hitraNavigacija.map(({ naslov, pot }) => (
                <li key={pot}>
                  <Link href={pot} className="transition-colors hover:text-krem">
                    {naslov}
                  </Link>
                </li>
              ))}
              <li>
                <a href={studio.lime} target="_blank" rel="noopener" className="transition-colors hover:text-krem">
                  Rezerviraj termin
                </a>
              </li>
              <li>
                <Link href="/#darilni-bon" className="transition-colors hover:text-krem">
                  Darilni bon
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {studio.googleProfil && (
          <div className="border-t border-krem/12 py-8">
            <a
              href={studio.googleProfil}
              target="_blank"
              rel="noopener"
              className="text-telo text-krem/75 underline decoration-krem/25 underline-offset-4 transition-colors hover:text-krem"
            >
              Ste bili pri nas? Pustite oceno na Googlu.
            </a>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-krem/12 pt-8 text-malo text-krem/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {studio.polnoIme}. Vse pravice pridržane.</p>
          <p className="flex flex-wrap gap-x-5">
            <span>Piškotkov ne uporabljamo.</span>
            <span>
              Spletna stran:{' '}
              <a
                href="https://www.instagram.com/berna.digital"
                target="_blank"
                rel="noopener"
                className="underline decoration-krem/30 underline-offset-4 transition-colors hover:text-krem"
              >
                Berna
              </a>
            </span>
          </p>
        </div>
      </Vsebnik>
    </footer>
  )
}

function PovezavaOmrezja({
  href,
  naslov,
  children,
}: {
  href: string
  naslov: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={naslov}
      className="flex size-11 items-center justify-center rounded-full border border-krem/20 text-krem/70 transition-all duration-300 ease-mehko hover:border-krem/50 hover:text-krem"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4.5">
        {children}
      </svg>
    </a>
  )
}
