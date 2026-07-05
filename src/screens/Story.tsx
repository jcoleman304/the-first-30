import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import AudioPlayer from '../components/AudioPlayer'
import Loading from '../components/Loading'
import { useStoryChapters, audioUrl } from '../hooks/useContent'

// Long-form (~25 min) chaptered story. Opt-in. A gentle content note appears before the
// sensitive chapter, and the user must confirm before it plays. Spec §5, §11.
export default function Story() {
  const navigate = useNavigate()
  const { data: chapters, isLoading } = useStoryChapters()
  const [active, setActive] = useState<number | null>(null)
  const [confirmedSensitive, setConfirmedSensitive] = useState(false)

  if (isLoading) return <Loading />

  const activeChapter = chapters?.find((c) => c.chapter_order === active)
  const needsNote = activeChapter?.is_sensitive && !confirmedSensitive

  return (
    <AppLayout nav>
      <div className="flex flex-col gap-5">
        <button onClick={() => navigate(-1)} className="link self-start text-sm">
          ← Back
        </button>

        <div>
          <h1 className="font-display text-3xl text-ink">Karen’s Story</h1>
          <p className="mt-1 text-grey">
            Thirty-four years, in her own words. Listen when you’re ready — start anywhere, stop
            anytime.
          </p>
        </div>

        {activeChapter && (
          <div className="card p-4">
            {needsNote ? (
              <div className="flex flex-col gap-3 text-center">
                <p className="font-display text-lg text-ink">A gentle heads-up</p>
                <p className="text-sm leading-relaxed text-grey">
                  This chapter touches the hardest part of the story. It’s honest, and it may be
                  heavy. You can skip it, or come back to it another time. Only listen if you’re
                  ready.
                </p>
                <div className="flex flex-col gap-2">
                  <button onClick={() => setConfirmedSensitive(true)} className="btn-primary">
                    I’m ready — play this chapter
                  </button>
                  <button onClick={() => setActive(null)} className="btn-secondary">
                    Not right now
                  </button>
                </div>
              </div>
            ) : (
              <AudioPlayer
                src={audioUrl(activeChapter.audio_path)}
                title={activeChapter.title}
              />
            )}
          </div>
        )}

        <ul className="flex flex-col gap-2">
          {chapters?.map((c, i) => (
            <li key={c.chapter_order}>
              <button
                onClick={() => {
                  setConfirmedSensitive(false)
                  setActive(c.chapter_order)
                }}
                className={`flex w-full items-center gap-3 rounded-card p-4 text-left ring-1 transition ${
                  active === c.chapter_order
                    ? 'bg-blue-tint ring-blue-sky'
                    : 'bg-white ring-blue-tint hover:bg-dawn'
                }`}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-tint font-semibold text-blue-primary">
                  {i + 1}
                </span>
                <span className="flex-1 font-medium text-ink">{c.title}</span>
                {c.is_sensitive && (
                  <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink">
                    Sensitive
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </AppLayout>
  )
}
