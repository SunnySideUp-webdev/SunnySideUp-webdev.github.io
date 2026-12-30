const PETALS = [
  [50, 19], [71.92, 28.08], [81, 50], [71.92, 71.92],
  [50, 81], [28.08, 71.92], [19, 50], [28.08, 28.08],
] as const

type FlowerProps = {
  className?: string
  /** Petal color. Defaults to lilac, or ink when `dark` is set. */
  color?: string
  dark?: boolean
  /** Adds a small white dot in the middle. */
  center?: boolean
}

export function Flower({ className, color, dark = false, center = false }: FlowerProps) {
  const fill = color ?? (dark ? '#111111' : 'var(--lilac-mid)')
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill={fill}>
        {PETALS.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="13" />)}
        <circle cx="50" cy="50" r="24" />
      </g>
      {center && <circle cx="50" cy="50" r="8" fill="#fff" />}
    </svg>
  )
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 1c2.2 11.9 6.1 16 19 19-12.9 3-16.8 7.1-19 19C17.8 27.1 13.9 23 1 20 13.9 17 17.8 12.9 20 1Z" fill="currentColor" />
    </svg>
  )
}
