/**
 * Osveži cenik iz Lime bookinga.
 *
 * Podatki so v Next.js RSC payloadu na Limeovi strani za naročanje. To ni uraden
 * vmesnik, zato lahko kadarkoli neha delovati — in napačna cena je slabša od stare.
 * Zato zajem nikoli ne prepiše shranjenega cenika, dokler ne prestane preverjanj.
 *
 *   node scripts/osvezi-cenik.mjs            zajem iz Lime
 *   node scripts/osvezi-cenik.mjs --datoteka data/lime-raw.html
 */
import { readFile, writeFile } from 'node:fs/promises'

const VIR = 'https://form.lime-booking.com/sl/pikanaistudio/service'
const CILJ = 'data/lime-storitve.json'
const NAJMANJ_STORITEV = 40

const izDatoteke = process.argv.indexOf('--datoteka')

function izlusciJson(html) {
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

function preslikaj(surove) {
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
function preveri(storitve) {
  if (storitve.length < NAJMANJ_STORITEV) {
    throw new Error(`Zajetih le ${storitve.length} storitev, pričakovanih vsaj ${NAJMANJ_STORITEV}.`)
  }
  const brezCene = storitve.filter((s) => !(s.cena > 0))
  if (brezCene.length) {
    throw new Error(`Brez cene: ${brezCene.map((s) => s.ime).join(', ')}`)
  }
}

try {
  const html = izDatoteke > -1
    ? await readFile(process.argv[izDatoteke + 1], 'utf8')
    : await fetch(VIR, { headers: { 'user-agent': 'Mozilla/5.0' } }).then((r) => {
        if (!r.ok) throw new Error(`Lime je vrnil ${r.status}`)
        return r.text()
      })

  const storitve = preslikaj(izlusciJson(html))
  preveri(storitve)

  await writeFile(CILJ, JSON.stringify({ vir: VIR, zajeto: new Date().toISOString(), stevilo: storitve.length, storitve }, null, 2) + '\n')
  console.log(`✓ Cenik osvežen — ${storitve.length} storitev.`)
} catch (napaka) {
  const staro = await readFile(CILJ, 'utf8').then(JSON.parse).catch(() => null)
  if (!staro) {
    console.error(`✗ Zajem cenika ni uspel in shranjenega cenika ni: ${napaka.message}`)
    process.exit(1)
  }
  console.warn(`⚠ Zajem cenika ni uspel: ${napaka.message}`)
  console.warn(`  Uporabljam shranjenega z dne ${staro.zajeto} (${staro.stevilo} storitev).`)
}
