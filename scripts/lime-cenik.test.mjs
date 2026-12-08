// Testi za razčlenjevanje Limeove strani (npm test).
// Lime ni uraden vmesnik, zato ti testi zaklenejo pričakovano obliko podatkov.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { izlusciJson, preslikaj, preveri, NAJMANJ_STORITEV } from './lime-cenik.mjs'

const storitev = (n, vec = {}) => ({
  serviceId: `s${n}`,
  name: `Storitev  ${n}`,
  service_tag: [{ tag: { TagNameLocalized: [{ name: ' Nohti ' }] } }],
  baseDurationMins: 60,
  priceBaseCents: 4000,
  images: [],
  description: '<p>Prvi odstavek</p><p>Nega &amp; lak</p>',
  ...vec,
})

/** Stran, kot jo vrne Lime: podatki razrezani v več klicev self.__next_f.push. */
function stran(storitve) {
  const payload = `0:{"tenant":"pika"}\n1:{"services":${JSON.stringify(storitve)},"po":"]}"}`
  const pol = Math.floor(payload.length / 2)
  const klic = (del) => `<script>self.__next_f.push([1,${JSON.stringify(del)}])</script>`
  return `<html><body>${klic(payload.slice(0, pol))}${klic(payload.slice(pol))}</body></html>`
}

test('izlušči seznam storitev iz razrezanega payloada', () => {
  const surove = [storitev(1, { name: 'Ime z ] in { v nizu' }), storitev(2)]
  assert.deepEqual(izlusciJson(stran(surove)), surove)
})

test('preslika v obliko cenika', () => {
  const [s] = preslikaj([storitev(1, { adjustedDuration: 45, minPrice: 3500 })])
  assert.deepEqual(s, {
    id: 's1',
    ime: 'Storitev 1',
    skupina: 'Nohti',
    minute: 45,
    cena: 35,
    slika: null,
    opis: ['Prvi odstavek', 'Nega & lak'],
  })
})

test('brez minPrice vzame osnovno ceno v centih', () => {
  assert.equal(preslikaj([storitev(1)])[0].cena, 40)
})

test('javi napako, če Lime spremeni zapis', () => {
  assert.throws(() => izlusciJson('<html>brez podatkov</html>'), /ni seznama storitev/)
})

test('zavrne premalo storitev ali storitev brez cene', () => {
  const polno = Array.from({ length: NAJMANJ_STORITEV }, (_, i) => storitev(i))
  assert.doesNotThrow(() => preveri(preslikaj(polno)))
  assert.throws(() => preveri(preslikaj(polno.slice(1))), /Zajetih le/)
  const brezCene = polno.map((s, i) => (i === 0 ? { ...s, priceBaseCents: 0 } : s))
  assert.throws(() => preveri(preslikaj(brezCene)), /Brez cene/)
})
