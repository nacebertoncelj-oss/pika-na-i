import { useMemo } from 'react'

import type { KatalogVnos } from '@/lib/storitve'

/*
  Logika kataloga: iskanje brez strešic, filtri, razvrščanje. Ločeno od prikaza,
  da jo je mogoče preizkusiti in po potrebi uporabiti še kje.
*/

export type Razvrstitev = 'priporočeno' | 'cena-gor' | 'cena-dol' | 'trajanje'

export const RAZVRSTITVE: { kljuc: Razvrstitev; ime: string }[] = [
  { kljuc: 'priporočeno', ime: 'Priporočeno' },
  { kljuc: 'cena-gor', ime: 'Cena: najprej nižja' },
  { kljuc: 'cena-dol', ime: 'Cena: najprej višja' },
  { kljuc: 'trajanje', ime: 'Trajanje: najkrajše' },
]

export type Trajanje = 'vse' | 'do30' | 'do60' | 'nad60'

export const TRAJANJA: { kljuc: Trajanje; ime: string }[] = [
  { kljuc: 'vse', ime: 'Vsa trajanja' },
  { kljuc: 'do30', ime: 'do 30 min' },
  { kljuc: 'do60', ime: '30–60 min' },
  { kljuc: 'nad60', ime: 'nad 1 uro' },
]

export type Filtri = {
  iskanje: string
  skupine: string[] // prazno = vse
  trajanje: Trajanje
  najvecCena: number | null
  razvrstitev: Razvrstitev
}

export const PRAZNI_FILTRI: Filtri = {
  iskanje: '',
  skupine: [],
  trajanje: 'vse',
  najvecCena: null,
  razvrstitev: 'priporočeno',
}

/** »Sanacija« najde »Sanacija«, »obrvi« najde »Obrvi« — brez strešic in velikih črk. */
export const poenostavi = (v: string) =>
  v
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const ustrezaTrajanju = (minute: number, t: Trajanje) => {
  if (t === 'do30') return minute <= 30
  if (t === 'do60') return minute > 30 && minute <= 60
  if (t === 'nad60') return minute > 60
  return true
}

export function useFiltriranKatalog(katalog: KatalogVnos[], filtri: Filtri) {
  return useMemo(() => {
    const iskanje = poenostavi(filtri.iskanje.trim())
    const besede = iskanje.split(/\s+/).filter(Boolean)

    const zadetki = katalog.filter((s) => {
      if (filtri.skupine.length && !filtri.skupine.includes(s.skupinaSlug)) return false
      if (!ustrezaTrajanju(s.minute, filtri.trajanje)) return false
      if (filtri.najvecCena !== null && s.cena > filtri.najvecCena) return false
      if (!besede.length) return true
      const seno = poenostavi(`${s.ime} ${s.skupina} ${s.opis.join(' ')}`)
      return besede.every((b) => seno.includes(b))
    })

    const razvrsceni = [...zadetki]
    if (filtri.razvrstitev === 'cena-gor') razvrsceni.sort((a, b) => a.cena - b.cena)
    else if (filtri.razvrstitev === 'cena-dol') razvrsceni.sort((a, b) => b.cena - a.cena)
    else if (filtri.razvrstitev === 'trajanje') razvrsceni.sort((a, b) => a.minute - b.minute)
    // »priporočeno« ohrani vrstni red skupin in cene navzdol znotraj skupine — kot je katalog.

    return razvrsceni
  }, [katalog, filtri])
}

export const jeAktivenFilter = (f: Filtri) =>
  Boolean(f.iskanje.trim()) || f.skupine.length > 0 || f.trajanje !== 'vse' || f.najvecCena !== null

/** Zaokroženi koraki za drsnik najvišje cene, izpeljani iz kataloga. */
export const najvisjaCena = (katalog: KatalogVnos[]) =>
  Math.ceil(Math.max(...katalog.map((s) => s.cena)) / 10) * 10
