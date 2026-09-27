import { Manjka } from '@/components/ui/Manjka'
import { Puscica } from '@/components/ui/Gumb'
import { Razkrij } from '@/components/ui/Razkrij'
import { Sekcija, Vsebnik } from '@/components/ui/Sekcija'
import { Zastor } from '@/components/ui/Zastor'
import { mnenja, studio } from '@/lib/vsebina'

/**
 * Namerno brez kartic in brez velikega temnega bloka. Domača stran se mora dati
 * preleteti, mnenja pa so tu zato, da potrdijo vtis, ne da ga ustavijo.
 * Zastor potiši ozadje strani, ker bi sicer vzorec tekmoval z besedilom.
 */
export function Mnenja() {
  return (
    <Sekcija id="mnenja">
      <Vsebnik>
        <Zastor>
        <Razkrij>
          <p className="nadnaslov mb-12 text-center">{mnenja.nadnaslov}</p>
        </Razkrij>

        <ul className="grid gap-14 border-y border-travertin/40 py-14 sm:grid-cols-3 sm:gap-12 lg:gap-16">
          {mnenja.seznam.map((mnenje, i) => (
            <Razkrij key={mnenje.avtor} zamik={i * 0.08}>
              <li className="flex h-full flex-col">
                <span aria-hidden="true" className="mb-5 font-naslov text-5xl leading-none text-zlato/60">
                  “
                </span>
                <blockquote className="flex-1 text-uvod leading-relaxed text-besedilo/75">{mnenje.besedilo}</blockquote>
                <p className="mt-7 flex items-center gap-2.5 font-naslov text-h3 font-naslovna text-besedilo">
                  {mnenje.avtor}
                  {mnenje.emoji && (
                    <span aria-hidden="true" className="font-sans text-[0.8em]">
                      {mnenje.emoji}
                    </span>
                  )}
                </p>
              </li>
            </Razkrij>
          ))}
        </ul>

        <Razkrij zamik={0.16}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
            <p className="text-telo text-tiho">{mnenja.poziv.besedilo}</p>

            {studio.googleOcena ? (
              <a
                href={studio.googleOcena}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 text-telo text-besedilo underline decoration-travertin underline-offset-4 transition-colors hover:decoration-rjava"
              >
                {mnenja.poziv.gumb}
                <Puscica className="size-3.5" />
              </a>
            ) : (
              <Manjka kaj="povezava za oceno na Googlu — profila podjetja najbrž še ni" />
            )}
          </div>
        </Razkrij>
        </Zastor>
      </Vsebnik>
    </Sekcija>
  )
}
