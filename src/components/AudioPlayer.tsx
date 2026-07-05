import { useEffect, useRef, useState } from 'react'

interface Props {
  /** Playable URL, or null when no audio is set (placeholder content). */
  src: string | null
  title?: string
  /** Auto-advance / completion callback, e.g. to mark a day complete. */
  onEnded?: () => void
}

function fmt(sec: number): string {
  if (!isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Minimal, accessible audio player. Play/pause + scrub, styled in sky blue (spec §4/§5).
 * Degrades to a clear "audio coming soon" state when src is null so the flow stays testable
 * end-to-end with placeholder/silent files. Spec §10.
 */
export default function AudioPlayer({ src, title, onEnded }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    setPlaying(false)
    setCurrent(0)
    setDuration(0)
  }, [src])

  const toggle = () => {
    const el = audioRef.current
    if (!el) return
    if (playing) {
      el.pause()
    } else {
      void el.play()
    }
  }

  const seek = (value: number) => {
    const el = audioRef.current
    if (!el) return
    el.currentTime = value
    setCurrent(value)
  }

  if (!src) {
    return (
      <div className="rounded-card bg-blue-tint px-4 py-5 text-center">
        {title && <p className="mb-1 font-display text-lg text-ink">{title}</p>}
        <p className="text-sm text-grey">Audio for this message is on its way.</p>
      </div>
    )
  }

  return (
    <div className="rounded-card bg-blue-tint px-4 py-4">
      {title && <p className="mb-3 font-display text-lg text-ink">{title}</p>}
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          setPlaying(false)
          onEnded?.()
        }}
      />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-sky text-white shadow transition hover:brightness-105 active:brightness-95"
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <div className="flex-1">
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={current}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label="Seek"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white accent-blue-sky"
          />
          <div className="mt-1 flex justify-between text-xs tabular-nums text-grey">
            <span>{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
