'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

import { SlikaUmirjena } from '@/components/ui/SlikaUmirjena'
import { cenaEur, trajanje, type KatalogVnos, type Skupina } from '@/lib/storitve'

import { Cip, GumbRezerviraj, Iskalnik, IzbiraRazvrstitve, NiZadetkov, OpisStoritve } from './Gradniki'
import {
  PRAZNI_FILTRI,
  TRAJANJA,
  jeAktivenFilter,
  najvisjaCena,
  useFiltriranKatalog,
  type Filtri,
} from './skupno'

/**
 * Katalog storitev — seznam s filtri.
 *
 * Kot trgovina s stranskim stolpcem: levo filtri (več skupin hkrati, trajanje, najvišja
 * cena), desno gost seznam vrstic s sličico, ceno in gumbom. Na telefonu stranskega
 * stolpca ni: nad seznamom so iskanje in čipi skupin.
 */
export function KatalogSeznam({ katalog, skupine }: { katalog: KatalogVnos[]; skupine: Skupina[] }) {
  // `?skupina=obrvi` (kartice na domači strani) odpre katalog z že obkljukano skupino.
  const skupinaIzUrl = useSearchParams().get('skupina')
  const [filtri, nastaviFiltre] = useState<Filtri>(() => ({
    ...PRAZNI_FILTRI,
    skupine: skupine.some((s) => s.slug === skupinaIzUrl) ? [skupinaIzUrl as string] : [],
  }))
  const [odprta, nastaviOdprto] = useState<number | null>(null)
  const [iskanjeOdprto, nastaviIskanjeOdprto] = useState(false)
  const zadetki = useFiltriranKatalog(katalog, filtri)
  const strop = najvisjaCena(katalog)

  const preklopiSkupino = (slug: string) =>
    nastaviFiltre((f) => ({
      ...f,
      skupine: f.skupine.includes(slug) ? f.skupine.filter((s) => s !== slug) : [...f.skupine, slug],
    }))

  const cipi = (indeksi: number[]) =>
    indeksi
      .map((i) => skupine[i])
      .filter(Boolean)
      .map((s) => (
        <Cip key={s.slug} izbran={filtri.skupine.includes(s.slug)} onClick={() => preklopiSkupino(s.slug)}>
          {s.ime}
        </Cip>
      ))

  const filtriVsebina = (
    <div className="space-y-8">
      <fieldset>
        <legend className="nadnaslov mb-4">Skupina</legend>
        <ul className="space-y-2.5">
          {skupine.map((s) => {
            const izbrana = filtri.skupine.includes(s.slug)
            return (
              <li key={s.slug}>
                <label className="flex cursor-pointer items-center gap-3 text-malo">
                  <input
                    type="checkbox"
                    checked={izbrana}
                    onChange={() => preklopiSkupino(s.slug)}
                    className="size-4 accent-rjava"
                  />
                  <span className={`flex-1 ${izbrana ? 'text-besedilo' : 'text-besedilo/75'}`}>{s.ime}</span>
                  <span className="text-drobno tabular-nums text-tiho">{s.storitve.length}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="nadnaslov mb-4">Trajanje</legend>
        <ul className="space-y-2.5">
          {TRAJANJA.map((t) => (
            <li key={t.kljuc}>
              <label className="flex cursor-pointer items-center gap-3 text-malo">
                <input
                  type="radio"
                  name="trajanje"
                  checked={filtri.trajanje === t.kljuc}
                  onChange={() => nastaviFiltre((f) => ({ ...f, trajanje: t.kljuc }))}
                  className="size-4 accent-rjava"
                />
                <span className={filtri.trajanje === t.kljuc ? 'text-besedilo' : 'text-besedilo/75'}>{t.ime}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div>
        <label className="nadnaslov mb-4 block" htmlFor="najvec-cena">
          Cena do{' '}
          <span className="normal-case tracking-normal text-besedilo">
            {cenaEur(filtri.najvecCena ?? strop)}
          </span>
        </label>
        <input
          id="najvec-cena"
          type="range"
          min={10}
          max={strop}
          step={5}
          value={filtri.najvecCena ?? strop}
          onChange={(e) => {
            const v = Number(e.target.value)
            nastaviFiltre((f) => ({ ...f, najvecCena: v >= strop ? null : v }))
          }}
          className="w-full accent-rjava"
        />
        <div className="mt-1 flex justify-between text-drobno text-tiho">
          <span>10 €</span>
          <span>{cenaEur(strop)}</span>
        </div>
      </div>

      {jeAktivenFilter(filtri) && (
        <button
          type="button"
          onClick={() => nastaviFiltre((f) => ({ ...PRAZNI_FILTRI, razvrstitev: f.razvrstitev }))}
          className="text-malo underline decoration-travertin underline-offset-4 hover:text-besedilo"
        >
          Počisti vse filtre
        </button>
      )}
    </div>
  )

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
      {/* Stranski stolpec na širokih zaslonih. */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">{filtriVsebina}</div>
      </aside>

      <div>
        {/* Telefon: skupine kot čipi za takojšnje filtriranje, iskanje je privzeto zloženo. */}
        <div className="lg:hidden">
          {/*
            Čipi imajo stalen odmik in velikost; polnijo se samo z vrstnim redom. Ta vrstni red
            (lupa, Vse, Obrvi, Trepalnice | Permanentni make-up, Manikura, Pedikura | Depilacija,
            Paketi) pri pisavi 16 px v 335 px široki vrstici zapolni vse tri vrstice ~86–94 %.
          */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-label="Išči storitev"
              aria-expanded={iskanjeOdprto}
              onClick={() => nastaviIskanjeOdprto((o) => !o)}
              className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                iskanjeOdprto || filtri.iskanje
                  ? 'border-rjava bg-rjava text-krem'
                  : 'border-travertin/50 bg-bela text-besedilo'
              }`}
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-4">
                <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M13.5 13.5 17 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
            <Cip izbran={filtri.skupine.length === 0} onClick={() => nastaviFiltre((f) => ({ ...f, skupine: [] }))}>
              Vse
            </Cip>
            {cipi([0, 2, 1, 3, 4, 5, 6])}
          </div>

          {(iskanjeOdprto || filtri.iskanje) && (
            <Iskalnik
              vrednost={filtri.iskanje}
              nastavi={(v) => nastaviFiltre((f) => ({ ...f, iskanje: v }))}
              samoFokus
              className="mt-3"
            />
          )}
        </div>

        {/* Širok zaslon: iskanje in razvrščanje v orodni vrstici, filtri ob strani. */}
        <div className="hidden gap-3 lg:flex lg:items-center">
          <Iskalnik
            vrednost={filtri.iskanje}
            nastavi={(v) => nastaviFiltre((f) => ({ ...f, iskanje: v }))}
            className="flex-1"
          />
          <IzbiraRazvrstitve
            vrednost={filtri.razvrstitev}
            nastavi={(v) => nastaviFiltre((f) => ({ ...f, razvrstitev: v }))}
          />
        </div>

        <p className="mt-5 text-malo text-tiho" aria-live="polite">
          {zadetki.length === katalog.length
            ? `${katalog.length} storitev`
            : `${zadetki.length} od ${katalog.length} storitev`}
        </p>

        {zadetki.length === 0 ? (
          <div className="mt-4">
            <NiZadetkov ponastavi={() => nastaviFiltre(PRAZNI_FILTRI)} />
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-travertin/40 border-y border-travertin/40">
            {zadetki.map((s) => {
              const slika = s.slika ?? s.skupinaSlika
              const imaOpis = s.opis.length > 0
              const jeOdprta = odprta === s.id
              return (
                <li key={s.id} className="py-4">
                  <div className="flex items-center gap-4 sm:gap-5">
                    {slika && (
                      <div className="group relative size-16 shrink-0 overflow-hidden rounded-mehko bg-pesek sm:size-20">
                        <SlikaUmirjena src={slika} alt="" fill sizes="5rem" className={s.slika ? '' : 'opacity-70'} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="text-drobno font-oznaka uppercase tracking-[0.14em] text-tiho">{s.skupina}</p>
                      {imaOpis ? (
                        <button
                          type="button"
                          aria-expanded={jeOdprta}
                          onClick={() => nastaviOdprto(jeOdprta ? null : s.id)}
                          className="mt-0.5 text-left font-sans text-telo font-oznaka leading-snug hover:underline decoration-travertin underline-offset-4"
                        >
                          {s.ime}
                        </button>
                      ) : (
                        <h2 className="mt-0.5 font-sans text-telo font-oznaka leading-snug">{s.ime}</h2>
                      )}
                      <p className="mt-1 text-malo text-tiho">
                        {trajanje(s.minute)}
                        <span className="sm:hidden"> · {cenaEur(s.cena)}</span>
                      </p>
                      <span className="mt-2 inline-block sm:hidden">
                        <GumbRezerviraj id={s.id} majhen tih />
                      </span>
                    </div>

                    <span className="hidden shrink-0 font-sans text-uvod tabular-nums sm:block">{cenaEur(s.cena)}</span>
                    <span className="hidden sm:block">
                      <GumbRezerviraj id={s.id} majhen />
                    </span>
                  </div>

                  {imaOpis && (
                    <div className="sm:pl-25">
                      <OpisStoritve storitev={s} odprt={jeOdprta} />
                    </div>
                  )}

                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
