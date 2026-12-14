/**
 * Vidna zaplata za vsebino, ki je od stranke še nimamo.
 *
 * Namenoma je opazna: med gradnjo naj bo na prvi pogled jasno, kaj manjka.
 * Pred objavo mora biti na strani nič takih — `npm run manjka` jih prešteje.
 */
export function Manjka({ kaj, kdo = 'Pika' }: { kaj: string; kdo?: string }) {
  return (
    <p
      data-manjka
      className="inline-flex items-start gap-2 rounded-mehko border border-dashed border-zlato/60 bg-zlato/8 px-4 py-3 text-left text-malo leading-relaxed text-besedilo/70"
    >
      <span aria-hidden="true" className="mt-px text-zlato">
        ◇
      </span>
      <span>
        <strong className="font-medium text-besedilo/85">Manjka:</strong> {kaj}
        <span className="text-tiho"> · {kdo}</span>
      </span>
    </p>
  )
}
