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
import { izlusciJson, preslikaj, preveri } from './lime-cenik.mjs'

const VIR = 'https://form.lime-booking.com/sl/pikanaistudio/service'
const CILJ = 'data/lime-storitve.json'

const izDatoteke = process.argv.indexOf('--datoteka')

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
