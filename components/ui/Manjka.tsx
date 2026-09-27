/**
 * Vidna zaplata za vsebino, ki je od stranke še nimamo.
 *
 * Namenoma je opazna: med gradnjo naj bo na prvi pogled jasno, kaj manjka.
 * Pred objavo mora biti na strani nič takih — `npm run manjka` jih prešteje.
 */
export function Manjka({ kaj, kdo = 'Pika', svetlo = false }: { kaj: string; kdo?: string; svetlo?: boolean }) {
  return (
    <p
      data-manjka
      className={[
        'inline-flex items-start gap-2 rounded-mehko border border-dashed px-4 py-3 text-left text-malo leading-relaxed',
        svetlo
          ? 'border-zlato-svetlo/50 bg-krem/8 text-krem/75'
          : 'border-zlato/60 bg-zlato/8 text-besedilo/70',
      ].join(' ')}
    >
      <span aria-hidden="true" className={svetlo ? 'mt-px text-zlato-svetlo' : 'mt-px text-zlato'}>
        ◇
      </span>
      <span>
        <strong className={`font-medium ${svetlo ? 'text-krem' : 'text-besedilo/85'}`}>Manjka:</strong> {kaj}
        <span className={svetlo ? 'text-krem/50' : 'text-tiho'}> · {kdo}</span>
      </span>
    </p>
  )
}
