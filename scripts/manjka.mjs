/**
 * Prešteje vidne zaplate <Manjka> v zgrajeni strani.
 *
 * Pred objavo mora biti izid nič. Zaženi po `next build`:
 *   node scripts/manjka.mjs
 */
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const KORENSKA = '.next/server/app'

async function vseDatoteke(pot) {
  const vnosi = await readdir(pot, { withFileTypes: true }).catch(() => [])
  const izid = []
  for (const vnos of vnosi) {
    const polna = join(pot, vnos.name)
    if (vnos.isDirectory()) izid.push(...(await vseDatoteke(polna)))
    else if (vnos.name.endsWith('.html')) izid.push(polna)
  }
  return izid
}

const datoteke = await vseDatoteke(KORENSKA)
if (!datoteke.length) {
  console.error('✗ Ni zgrajenih strani. Najprej poženi `next build`.')
  process.exit(1)
}

let skupaj = 0
for (const datoteka of datoteke.sort()) {
  const html = await readFile(datoteka, 'utf8')
  // React med besedilna vozlišča vrine <!-- -->, zato jih pred branjem odstranimo.
  const cisto = html.replaceAll('<!-- -->', '')
  const zadetki = [...cisto.matchAll(/Manjka:<\/strong>([\s\S]*?)<span/g)].map((m) =>
    m[1].replace(/<[^>]*>/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').trim(),
  )
  if (!zadetki.length) continue
  skupaj += zadetki.length
  console.log(`\n${datoteka.replace(KORENSKA, '').replace('.html', '') || '/'}`)
  for (const zadetek of zadetki) console.log(`  · ${zadetek}`)
}

console.log(skupaj ? `\n${skupaj} manjkajočih podatkov.` : '\n✓ Nič ne manjka.')
