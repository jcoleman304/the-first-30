interface Props {
  day: number
  /** Smaller variant for milestone share cards, etc. */
  size?: 'lg' | 'md'
}

/**
 * The rising-sun clean-day counter — the signature element. The day number sits inside a
 * soft gold sun-arc that echoes the logo, with a thin winding-path divider beneath it.
 * Everything else on the screen stays quiet around this. Spec §4.
 */
export default function RisingSunCounter({ day, size = 'lg' }: Props) {
  const dim = size === 'lg' ? 220 : 150
  const numberClass = size === 'lg' ? 'text-6xl' : 'text-4xl'

  return (
    <div className="flex animate-sun-rise flex-col items-center" aria-label={`Day ${day} clean`}>
      <div className="relative" style={{ width: dim, height: dim * 0.72 }}>
        <svg
          viewBox="0 0 220 158"
          width={dim}
          height={dim * 0.72}
          aria-hidden="true"
          className="absolute inset-0"
        >
          <defs>
            <radialGradient id="sunGlow" cx="50%" cy="82%" r="60%">
              <stop offset="0%" stopColor="#FDCD3D" stopOpacity="0.55" />
              <stop offset="70%" stopColor="#FDCD3D" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FDCD3D" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* soft glow */}
          <ellipse cx="110" cy="128" rx="105" ry="88" fill="url(#sunGlow)" />
          {/* sun arc — half sun rising */}
          <path d="M30 128 a80 80 0 0 1 160 0" fill="none" stroke="#FDCD3D" strokeWidth="4" />
          {/* rays */}
          <g stroke="#FDCD3D" strokeWidth="3" strokeLinecap="round" opacity="0.9">
            <line x1="110" y1="30" x2="110" y2="14" />
            <line x1="54" y1="52" x2="43" y2="41" />
            <line x1="166" y1="52" x2="177" y2="41" />
            <line x1="30" y1="96" x2="15" y2="90" />
            <line x1="190" y1="96" x2="205" y2="90" />
          </g>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
          <span className={`font-display font-semibold leading-none text-ink ${numberClass}`}>
            {day}
          </span>
        </div>
      </div>

      {/* winding-path divider */}
      <svg viewBox="0 0 200 20" width={dim * 0.8} height={18} aria-hidden="true" className="mt-1">
        <path
          d="M4 14 Q40 4 80 12 T160 10 T196 14"
          fill="none"
          stroke="#2785CF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 6"
          opacity="0.6"
        />
      </svg>

      <p className="mt-2 text-sm font-medium uppercase tracking-widest text-grey">
        Day {day} · {day === 1 ? 'clean' : 'days clean'}
      </p>
    </div>
  )
}
