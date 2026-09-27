// Izvleče cenik iz Lime bookinga. Podatki so v Next.js RSC payloadu na strani.
//   curl -sS -A "Mozilla/5.0" https://form.lime-booking.com/sl/pikanaistudio/service -o data/lime-raw.html
//   node data/lime-scrape.mjs data/lime-raw.html > data/lime-storitve.json
import { readFile } from 'node:fs/promises'

const VIR = 'https://form.lime-booking.com/sl/pikanaistudio/service'
const html = await readFile(process.argv[2] ?? 'data/lime-raw.html', 'utf8')

let flight = ''
for (const m of html.matchAll(/self\.__next_f\.push\(\[\d+,("(?:[^"\\]|\\[\s\S])*")\]\)/g)) {
  flight += JSON.parse(m[1])
}

const start = flight.indexOf('[', flight.indexOf('"services":['))
let depth = 0, end = -1, inStr = false, esc = false
for (let i = start; i < flight.length; i++) {
  const c = flight[i]
  if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue }
  if (c === '"') inStr = true
  else if (c === '[' || c === '{') depth++
  else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = i; break } }
}

const odstavki = h => (h || '')
  .replace(/<\/p>|<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&apos;/g, "'")
  .split('\n').map(s => s.replace(/​/g, '').trim()).filter(Boolean)

const storitve = JSON.parse(flight.slice(start, end + 1)).map(s => ({
  id: s.serviceId,
  ime: s.name.replace(/\s+/g, ' ').trim(),
  skupina: (s.service_tag || []).map(t => t.tag.TagNameLocalized[0].name.trim()).join(' | '),
  minute: s.adjustedDuration ?? s.baseDurationMins,
  cena: (s.minPrice ?? s.priceBaseCents) / 100,
  slika: s.fullImageUrl || (s.images || [])[0]?.fullImageUrl || null,
  opis: odstavki(s.description),
}))

console.log(JSON.stringify({ vir: VIR, zajeto: new Date().toISOString(), stevilo: storitve.length, storitve }, null, 2))
