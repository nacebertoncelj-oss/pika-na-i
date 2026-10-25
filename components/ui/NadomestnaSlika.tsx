/**
 * Ploščica namesto fotografije, kjer je nimamo (depilacija): podlaga pesek,
 * tanek lok iz vzorca v ozadju strani in zlata pika iz logotipa. Zapolni starša.
 */
export function NadomestnaSlika({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 flex items-center justify-center bg-pesek ${className}`}>
      <svg viewBox="0 0 120 120" className="h-[62%] w-auto">
        <path d="M30 108V58a30 30 0 0 1 60 0v50" fill="none" stroke="#cabfae" strokeWidth="1.2" />
        <circle cx="60" cy="24" r="2.4" fill="#b09266" />
      </svg>
    </div>
  )
}
