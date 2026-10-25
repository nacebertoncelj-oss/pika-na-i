import Link from 'next/link'

import { Puscica } from '@/components/ui/Gumb'
import { Razkrij } from '@/components/ui/Razkrij'
import { GlavaSekcije, Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { NadomestnaSlika } from '@/components/ui/NadomestnaSlika'
import { SlikaUmirjena } from '@/components/ui/SlikaUmirjena'
import { cenaEur, skupine } from '@/lib/storitve'

export function StoritvePregled() {
  return (
    <Sekcija id="storitve">
      <Vsebnik>
        <Razkrij>
          <GlavaSekcije
            nadnaslov="Storitve"
            naslov="Kaj ponujamo v studiu"
            uvod="Izbirate lahko med različnimi tehnikami oblikovanja in urejanja obrvi, vihanja trepalnic, BIAB manikuro, podaljševanjem nohtov, različnimi vrstami pedikure ter depilacijo telesa."
          />
        </Razkrij>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {skupine.map((skupina, i) => (
            <Razkrij key={skupina.slug} zamik={Math.min(i, 5) * 0.06}>
              <li className="h-full">
                <Link
                  href={`/storitve?skupina=${skupina.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-kartica bg-bela ring-1 ring-travertin/35 transition-all duration-500 ease-mehko hover:shadow-plavajoce hover:ring-travertin/60"
                >
                  {/* Fotografije iz Lime so ležeče 3:2. Pokončni okvir jim je odrezal skoraj polovico
                      širine in ostanek močno povečal; 4:3 je skoraj njihov izvirni kader. */}
                  <div className="relative aspect-4/3 overflow-hidden bg-pesek">
                    {skupina.slika ? (
                      <SlikaUmirjena
                        src={skupina.slika}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="group-hover:scale-105"
                        style={{ objectPosition: skupina.slikaPolozaj }}
                      />
                    ) : (
                      <NadomestnaSlika />
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full bg-krem/90 px-3 py-1 text-drobno tabular-nums text-besedilo/80 backdrop-blur">
                      od {cenaEur(skupina.odCene)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-h3 leading-tight">{skupina.ime}</h3>
                    <p className="mt-2 text-malo leading-relaxed text-tiho">{skupina.povzetek}</p>
                    <span className="mt-4 flex items-center gap-2 text-malo text-besedilo/55">
                      {skupina.storitve.length} {sklonStoritev(skupina.storitve.length)}
                      <Puscica className="ml-auto size-3.5" />
                    </span>
                  </div>
                </Link>
              </li>
            </Razkrij>
          ))}

          <Razkrij zamik={0.36}>
            <li className="h-full">
              {/* Kartica je gumb: sredinsko besedilo, za njim znak studia kot vodni žig. */}
              <Link
                href="/storitve"
                className="group relative flex h-full min-h-56 flex-col items-center justify-center overflow-hidden rounded-kartica bg-rjava p-6 text-center text-krem transition-all duration-500 ease-mehko hover:bg-rjava-temna hover:shadow-plavajoce"
              >
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[18%] -right-[22%] w-[115%] bg-krem/8 transition-transform duration-700 ease-mehko group-hover:-translate-x-2 group-hover:-translate-y-1"
                  style={{
                    aspectRatio: String(161.5 / 54.5),
                    maskImage: 'url(/logo/logo-kratek.svg)',
                    WebkitMaskImage: 'url(/logo/logo-kratek.svg)',
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                  }}
                />
                <h3 className="relative text-h3 leading-tight text-krem">Celoten cenik</h3>
                <span className="relative mt-3 flex items-center gap-2 text-malo text-krem/70 transition-colors group-hover:text-krem">
                  Vseh {skupine.reduce((v, s) => v + s.storitve.length, 0)} storitev
                  <Puscica />
                </span>
              </Link>
            </li>
          </Razkrij>
        </ul>
      </Vsebnik>
    </Sekcija>
  )
}

/** Slovenska dvojina: 1 storitev, 2 storitvi, 3–4 storitve, 5+ storitev. */
function sklonStoritev(n: number) {
  const stotine = n % 100
  if (stotine >= 11 && stotine <= 14) return 'storitev'
  const enice = n % 10
  if (enice === 1) return 'storitev'
  if (enice === 2) return 'storitvi'
  if (enice === 3 || enice === 4) return 'storitve'
  return 'storitev'
}
