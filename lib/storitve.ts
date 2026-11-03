import cenik from '@/data/lime-storitve.json'

export type Storitev = {
  id: number
  ime: string
  minute: number
  cena: number
  slika: string | null
  opis: string[]
}

export type Skupina = {
  slug: string
  ime: string
  povzetek: string
  storitve: Storitev[]
  odCene: number
  slika: string | null
  /** CSS `object-position`, kadar sredina kadra ni tisto, kar hočemo pokazati. */
  slikaPolozaj?: string
  /** Vrstice storitev brez sličic (pedikura). */
  brezSlik?: true
}

/**
 * Imena skupin v Lime bookingu se še ne ujemajo z imeni na strani — Pika jih bo
 * poenotila pri viru. Do takrat preslikamo tu. Ko bo Lime urejen, ostanejo ključi
 * enaki vrednostim in ta tabela lahko odpade.
 */
const PRESLIKAVA_SKUPIN: Record<string, string> = {
  'Glow paketi✨': 'Paketi',
  'Permanentni makeup': 'Permanentni make-up',
  // 'Spa tretmaji' namenoma ni preslikana: vsebuje le kopiji Spa manikure in Spa pedikure,
  // ki sta že v svojih skupinah.
}

/**
 * Vrstni red na strani: najprej to, kar ljudje najbolj iščejo.
 *
 * `slika` prevlada nad samodejnim izborom. Rabimo jo tam, kjer v Lime bookingu
 * fotografij ni (depilacija) ali kjer prva storitev po ceni ne predstavlja skupine.
 */
const VRSTNI_RED: { ime: string; slug: string; povzetek: string; slika?: string; slikaPolozaj?: string; brezSlik?: true }[] = [
  {
    ime: 'Obrvi',
    slug: 'obrvi',
    povzetek: 'Oblikovanje, barvanje in laminacija. Obrvi so Pikina posebna strast.',
  },
  {
    ime: 'Permanentni make-up',
    slug: 'permanentni-make-up',
    povzetek: 'Powder brows, microblading in lip blush. Obstojnost do dveh let.',
  },
  {
    ime: 'Trepalnice',
    slug: 'trepalnice',
    povzetek: 'Korejsko in klasično vihanje ter barvanje. Pozabite na maskaro.',
  },
  {
    ime: 'Manikura',
    slug: 'manikura',
    povzetek: 'BIAB, podaljševanje in spa ritual za roke.',
  },
  {
    ime: 'Pedikura',
    slug: 'pedikura',
    povzetek: 'Od klasične in spa pedikure do zahtevne nege in sanacij.',
    // Pikina želja: fotografije pedikure v Lime se ponavljajo in niso lepe — vrstice so brez njih,
    // kartica pa kaže pedikerski kotiček v studiu.
    slika: '/fotke/studio/studio-42.jpg',
    brezSlik: true,
  },
  {
    ime: 'Depilacija',
    slug: 'depilacija',
    povzetek: 'Celo telo, topel ali filmski vosek, ugodnejši paketi.',
    // Pikina želja: depilacija brez fotografij — kartica dobi nadomestno ploščico, vrstice so brez slik.
    brezSlik: true,
  },
  {
    ime: 'Paketi',
    slug: 'paketi',
    povzetek: 'Kombinacije dveh storitev v enem obisku, po ugodnejši ceni.',
    // Prva storitev po ceni bi pokazala samo obrvi; paket sta dve storitvi, zato skupna fotografija.
    slika: '/fotke/skupine/paketi.jpg',
  },
]

/**
 * Stranka je izrecna: vedno »studio«, nikoli »salon«. V Limeovih opisih se beseda
 * ponekod še pojavi, zato jo popravimo ob izpisu, dokler ni urejena pri viru.
 */
const SKLONI_SALON: [RegExp, string][] = [
  [/\bsalonu\b/gi, 'studiu'],
  [/\bsalona\b/gi, 'studia'],
  [/\bsalonom\b/gi, 'studiem'],
  [/\bsalone\b/gi, 'studie'],
  [/\bsalon\b/gi, 'studio'],
]

function brezSalona(besedilo: string) {
  return SKLONI_SALON.reduce((v, [vzorec, zamenjava]) => v.replace(vzorec, zamenjava), besedilo)
}

/** Emoji v imenih storitev so v Lime, na strani jih ne potrebujemo. */
const brezEmojijev = (v: string) => v.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').trim()

function ocisti(vrstica: (typeof cenik.storitve)[number]): Storitev & { skupina: string } {
  return {
    id: vrstica.id,
    ime: brezEmojijev(vrstica.ime),
    minute: vrstica.minute,
    cena: vrstica.cena,
    slika: vrstica.slika ? `/fotke/storitve/${vrstica.id}.jpg` : null,
    opis: vrstica.opis.map((o) => brezSalona(brezEmojijev(o))),
    skupina: PRESLIKAVA_SKUPIN[vrstica.skupina.trim()] ?? vrstica.skupina.trim(),
  }
}

const vseOciscene = cenik.storitve.map(ocisti)

export const skupine: Skupina[] = VRSTNI_RED.map(({ ime, slug, povzetek, slika, slikaPolozaj, brezSlik }) => {
  const vSkupini = vseOciscene.filter((s) => s.skupina === ime)

  // Spa manikura je v Lime podvojena v dveh skupinah — obdržimo prvo.
  const brezPodvojenih = vSkupini.filter(
    (s, i) => vSkupini.findIndex((d) => d.ime.toLowerCase() === s.ime.toLowerCase()) === i,
  )

  const storitve = brezPodvojenih.sort((a, b) => b.cena - a.cena)
  // Fotografija skupine (kartice) ostane tudi tam, kjer vrstice storitev nimajo svoje.
  const slikaSkupine = slika ?? storitve.find((s) => s.slika)?.slika ?? null

  return {
    slug,
    ime,
    povzetek,
    storitve: brezSlik ? storitve.map((s) => ({ ...s, slika: null })) : storitve,
    odCene: storitve.length ? Math.min(...storitve.map((s) => s.cena)) : 0,
    slika: slikaSkupine,
    slikaPolozaj,
    brezSlik,
  }
}).filter((s) => s.storitve.length > 0)

export const skupinaPoSlugu = (slug: string) => skupine.find((s) => s.slug === slug)

export const vseStoritve = skupine.flatMap((s) => s.storitve)

/** Storitev z vedenjem o skupini — za skupni katalog, kjer skupine niso več stene. */
export type KatalogVnos = Storitev & {
  skupina: string
  skupinaSlug: string
  /** Fotografija skupine kot nadomestek, kadar storitev svoje nima. */
  skupinaSlika: string | null
  /** Vrstni red v skupini (po ceni navzdol) — »priporočeno« razvrščanje. */
  vrstniRed: number
}

export const katalog: KatalogVnos[] = skupine.flatMap((s) =>
  s.storitve.map((st, i) => ({
    ...st,
    skupina: s.ime,
    skupinaSlug: s.slug,
    skupinaSlika: s.brezSlik ? null : s.slika,
    vrstniRed: i,
  })),
)

/**
 * Lime sprejme `?service=<id>` in seznam skrči na to eno storitev (preverjeno v živo
 * 27. 9. 2026). Ni dokumentirano — če neha delovati, pade nazaj na splošno naročanje.
 */
export const povezavaRezervacije = (limeUrl: string, id?: number) =>
  id ? `${limeUrl}?service=${id}` : limeUrl

export function trajanje(minute: number) {
  const ur = Math.floor(minute / 60)
  const min = minute % 60
  if (!ur) return `${min} min`
  if (!min) return ur === 1 ? '1 ura' : `${ur} ure`
  return `${ur} h ${min} min`
}

export function cenaEur(cena: number) {
  return Number.isInteger(cena) ? `${cena} €` : `${cena.toFixed(2).replace('.', ',')} €`
}
