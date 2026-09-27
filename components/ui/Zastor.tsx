import type { ReactNode } from 'react'

/**
 * Zastor: velika mehka kremna elipsa za vsebino, ki ozadje strani na tem mestu
 * potiši, ne pa izbriše. Namenjen sekcijam z malo vsebine in veliko besedila
 * (mnenja, kako do nas, vprašanja), kjer bi vzorec ozadja tekmoval s tekstom.
 *
 * Elipsa se razpne čez CELO sekcijo (Sekcija je `relative isolate`, zato je ona
 * vsebujoči blok), radij pa je natanko polovica sekcije, da je na vseh štirih robovih
 * povsem prosojna. Prej je segala 30 % čez rob in 45 % v sosednji sekciji: na telefonu
 * je razširila stran (navigacija je zdrsnila desno), fotografijo darilnega bona je
 * zameglila, na nogi pa pustila svetel odsev.
 */
export function Zastor({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_50%_at_center,var(--color-krem)_0%,var(--color-krem)_52%,color-mix(in_oklab,var(--color-krem)_70%,transparent)_76%,transparent_100%)]"
      />
      {children}
    </div>
  )
}
