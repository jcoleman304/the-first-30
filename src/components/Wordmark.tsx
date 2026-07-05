interface Props {
  tagline?: boolean
  size?: 'sm' | 'lg'
}

/** Brand mark: rising-sun glyph + "THE FIRST 30" wordmark + optional tagline. */
export default function Wordmark({ tagline = false, size = 'sm' }: Props) {
  const glyph = size === 'lg' ? 44 : 30
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <div className="flex items-center gap-2.5">
        <svg width={glyph} height={glyph} viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="30" r="11" fill="#FDCD3D" />
          <g stroke="#FDCD3D" strokeWidth="2.5" strokeLinecap="round">
            <line x1="32" y1="9" x2="32" y2="14" />
            <line x1="14" y1="18" x2="17.5" y2="21.5" />
            <line x1="50" y1="18" x2="46.5" y2="21.5" />
          </g>
          <path d="M0 44 Q16 34 32 42 T64 40 V64 H0 Z" fill="#3499E7" />
          <path d="M0 52 Q20 44 40 50 T64 50 V64 H0 Z" fill="#2785CF" />
          <path
            d="M30 64 Q36 56 32 50 Q28 46 34 44"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <span
          className={`font-display font-semibold tracking-tight text-blue-primary ${
            size === 'lg' ? 'text-3xl' : 'text-xl'
          }`}
        >
          THE FIRST 30
        </span>
      </div>
      {tagline && (
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-grey">
          Recovery Begins Here
        </span>
      )}
    </div>
  )
}
