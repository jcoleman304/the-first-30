import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import AudioPlayer from '../components/AudioPlayer'
import CrisisBar from '../components/CrisisBar'
import { useEmergencyContent, audioUrl } from '../hooks/useContent'
import { useProfile } from '../hooks/useProfile'
import { cleanDays, todayISO } from '../lib/cleanDays'
import { CRISIS_911, CRISIS_988, MEETING_SEARCH } from '../content/crisisResources'

// Highest-stakes surface. Spec §6:
//  - opens in one tap, no confirmation
//  - Screen 1 plays the "immediate" message, then three large paths
//  - 911/988/SAMHSA pinned on EVERY screen of the flow (via CrisisBar)
//  - all calls/texts use the native dialer/SMS; NEVER implies dispatch/monitoring
//  - crisis interaction content is NOT stored or analyzed

type Path = 'menu' | 'using' | 'danger' | 'voice'

export default function Emergency() {
  const navigate = useNavigate()
  const { data: content } = useEmergencyContent()
  const { data: profile } = useProfile()
  const [path, setPath] = useState<Path>('menu')

  // Record ONLY that the flow was opened, with a date — no crisis content. Enables the
  // next-morning follow-up check-in on Home. Spec §6 (minimal logging only).
  useEffect(() => {
    localStorage.setItem('f30_emergency_opened', todayISO())
  }, [])

  const immediate = content?.immediate
  const p1 = content?.path1
  const p3 = content?.path3

  return (
    <AppLayout>
      <div className="mx-auto flex max-w-md flex-col gap-4 py-3">
        {path !== 'menu' && (
          <button onClick={() => setPath('menu')} className="link self-start text-sm">
            ← Back
          </button>
        )}

        {/* SCREEN 1 — immediate reassurance + audio */}
        {path === 'menu' && (
          <section className="flex flex-col gap-4">
            <AudioPlayer
              src={audioUrl(immediate?.audio_path)}
              title={immediate?.title ?? "I'm here"}
            />
            <p className="rounded-card bg-blue-tint p-4 text-lg leading-relaxed text-ink">
              {immediate?.body_text ??
                "Hey. I'm here. You reached out, and that took something. Don't put the phone down. Take one breath with me — just one. Now, what's happening?"}
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => setPath('using')}
                className="rounded-card bg-blue-primary px-5 py-5 text-left text-lg font-semibold text-white"
              >
                I&rsquo;m thinking about using
              </button>
              <button
                onClick={() => setPath('danger')}
                className="rounded-card bg-emergency px-5 py-5 text-left text-lg font-semibold text-white"
              >
                I&rsquo;m in physical danger or a medical emergency
              </button>
              <button
                onClick={() => setPath('voice')}
                className="rounded-card bg-blue-sky px-5 py-5 text-left text-lg font-semibold text-white"
              >
                I just need a voice
              </button>
            </div>
          </section>
        )}

        {/* PATH 1 — thinking about using: grounding, reach out, journal, meetings */}
        {path === 'using' && (
          <section className="flex flex-col gap-4">
            <AudioPlayer src={audioUrl(p1?.audio_path)} title={p1?.title ?? "You're here"} />
            <p className="rounded-card bg-blue-tint p-4 leading-relaxed text-ink">
              {p1?.body_text ??
                "Okay. You're here, not there — that's everything right now. Let's ground first."}
            </p>

            <ol className="flex flex-col gap-3">
              <GroundStep n={1} title="Breathe">
                In for four, hold for four, out for four. Do it three times. Nothing else has to
                happen yet.
              </GroundStep>
              <GroundStep n={2} title="Name the feeling">
                Say it out loud or write it down. &ldquo;I feel ___.&rdquo; Named things get
                smaller.
              </GroundStep>
              <GroundStep n={3} title="Reach out to someone in your program">
                A sponsor, a friend in recovery, someone who gets it. You do not have to do this
                minute alone.
              </GroundStep>
            </ol>

            <div className="flex flex-col gap-2">
              <button onClick={() => navigate('/journal')} className="btn-secondary">
                Write it out in my journal
              </button>
              {MEETING_SEARCH.map((m) => (
                <a
                  key={m.url}
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  {m.label} ↗
                </a>
              ))}
            </div>

            <CrisisBar />
          </section>
        )}

        {/* PATH 2 — physical danger / medical emergency: Call 911 primary, NO counseling content */}
        {path === 'danger' && (
          <section className="flex flex-col gap-4">
            <p className="rounded-card bg-emergency/10 p-4 text-lg font-semibold leading-relaxed text-ink">
              Your safety comes first. Please call 911 now.
            </p>
            <a
              href={CRISIS_911.tel}
              className="w-full rounded-card bg-emergency px-5 py-6 text-center text-2xl font-bold text-white shadow-md"
            >
              Call 911
            </a>
            <a
              href={CRISIS_988.tel}
              className="w-full rounded-card bg-blue-tint px-5 py-4 text-center text-base font-semibold text-blue-primary"
            >
              Or call 988 (Suicide &amp; Crisis Lifeline)
            </a>
            <CrisisBar />
          </section>
        )}

        {/* PATH 3 — just need a voice: message, counter, journal / replay */}
        {path === 'voice' && (
          <section className="flex flex-col gap-4">
            <AudioPlayer src={audioUrl(p3?.audio_path)} title={p3?.title ?? "I've got you"} />
            <p className="rounded-card bg-blue-tint p-4 leading-relaxed text-ink">
              {p3?.body_text ??
                "I've got you. You don't need a reason. Just stay here with me a minute."}
            </p>

            <div className="rounded-card bg-white p-5 text-center ring-1 ring-blue-tint">
              <p className="text-sm text-grey">You are still here. That is real.</p>
              <p className="mt-1 font-display text-4xl text-ink">
                Day {cleanDays(profile?.clean_date)}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button onClick={() => navigate('/journal')} className="btn-secondary">
                Write in my journal
              </button>
              <button onClick={() => navigate('/home')} className="btn-secondary">
                Replay today&rsquo;s message
              </button>
            </div>

            <CrisisBar />
          </section>
        )}

        {/* Pinned on the menu screen too */}
        {path === 'menu' && <CrisisBar />}
      </div>
    </AppLayout>
  )
}

function GroundStep({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <li className="flex gap-3 rounded-card bg-white p-4 ring-1 ring-blue-tint">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-primary font-semibold text-white">
        {n}
      </span>
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-0.5 text-sm text-grey">{children}</p>
      </div>
    </li>
  )
}
