/**
 * Razčlenjevanje Limeove strani za naročanje v cenik.
 * Ločeno od skripte, da ga lahko preverijo testi (lime-cenik.test.mjs).
 */
export const NAJMANJ_STORITEV = 40

export function izlusciJson(html) {
  let flight = ''
  for (const m of html.matchAll(/self\.__next_f\.push\(\[\d+,("(?:[^"\\]|\\[\s\S])*")\]\)/g)) {
    flight += JSON.parse(m[1])
  }

  const kljuc = flight.indexOf('"services":[')
  if (kljuc < 0) throw new Error('V strani ni seznama storitev — Lime je najbrž spremenil zapis.')

  const zacetek = flight.indexOf('[', kljuc)
  let globina = 0, konec = -1, vNizu = false, ubezni = false
  for (let i = zacetek; i < flight.length; i++) {
    const c = flight[i]
    if (vNizu) {
      if (ubezni) ubezni = false
      else if (c === '\\') ubezni = true
      else if (c === '"') vNizu = false
      continue
    }
    if (c === '"') vNizu = true
    else if (c === '[' || c === '{') globina++
    else if (c === ']' || c === '}') { globina--; if (globina === 0) { konec = i; break } }
  }
  if (konec < 0) throw new Error('Seznama storitev ni bilo mogoče razčleniti.')

  return JSON.parse(flight.slice(zacetek, konec + 1))
}

const odstavki = (html) => (html || '')
  .replace(/<\/p>|<br\s*\/?>/g, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&apos;/g, "'")
  .split('\n')
  .map((v) => v.replace(/​/g, '').trim())
  .filter(Boolean)

export function preslikaj(surove) {
  return surove.map((s) => ({
    id: s.serviceId,
    ime: s.name.replace(/\s+/g, ' ').trim(),
    skupina: (s.service_tag || []).map((t) => t.tag.TagNameLocalized[0].name.trim()).join(' | '),
    minute: s.adjustedDuration ?? s.baseDurationMins,
    cena: (s.minPrice ?? s.priceBaseCents) / 100,
    slika: s.fullImageUrl || (s.images || [])[0]?.fullImageUrl || null,
    opis: odstavki(s.description),
  }))
}

/** Zajem je veljaven le, če ima dovolj storitev in vse cene. */
export function preveri(storitve) {
  if (storitve.length < NAJMANJ_STORITEV) {
    throw new Error(`Zajetih le ${storitve.length} storitev, pričakovanih vsaj ${NAJMANJ_STORITEV}.`)
  }
  const brezCene = storitve.filter((s) => !(s.cena > 0))
  if (brezCene.length) {
    throw new Error(`Brez cene: ${brezCene.map((s) => s.ime).join(', ')}`)
  }
}
