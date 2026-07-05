import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import Wordmark from '../components/Wordmark'
import RisingSunCounter from '../components/RisingSunCounter'
import EmergencyButton from '../components/EmergencyButton'
import Loading from '../components/Loading'
import { useProfile } from '../hooks/useProfile'
import { useProgramDay } from '../hooks/useContent'
import { cleanDays, programDay, milestoneForToday, phaseForDay, todayISO } from '../lib/cleanDays'

// Minimal, content-free record that the emergency flow was opened (spec §6). Client-only,
// no crisis content — just a date so we can offer the next-morning follow-up check-in.
const EMERGENCY_FLAG = 'f30_emergency_opened'
const FOLLOWUP_DONE = 'f30_followup_done'

function useFollowUp(): { show: boolean; dismiss: () => void } {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const opened = localStorage.getItem(EMERGENCY_FLAG)
    const done = localStorage.getItem(FOLLOWUP_DONE)
    // Show only the morning AFTER the flow was opened, and only once.
    if (opened && opened < todayISO() && done !== opened) setShow(true)
  }, [])
  const dismiss = () => {
    const opened = localStorage.getItem(EMERGENCY_FLAG)
    if (opened) localStorage.setItem(FOLLOWUP_DONE, opened)
    setShow(false)
  }
  return { show, dismiss }
}

export default function Home() {
  const { data: profile, isLoading } = useProfile()
  const day = programDay(profile?.clean_date)
  const totalDays = cleanDays(profile?.clean_date)
  const { data: today } = useProgramDay(day)
  const milestone = milestoneForToday(profile?.clean_date)
  const followUp = useFollowUp()

  if (isLoading) return <Loading />

  return (
    <AppLayout nav>
      <div className="flex flex-col gap-6">
        <Wordmark />

        {/* Signature moment */}
        <div className="pt-2">
          <RisingSunCounter day={totalDays} />
        </div>

        {/* 24h follow-up after an emergency-flow open (non-clinical, single-word). Spec §6. */}
        {followUp.show && (
          <FollowUpCard onAnswer={followUp.dismiss} />
        )}

        {/* Milestone nudge */}
        {milestone && (
          <Link
            to={`/milestone/${milestone}`}
            className="rounded-card bg-gold/20 p-4 text-center font-semibold text-ink ring-1 ring-gold/50"
          >
            🌅 You&rsquo;ve reached Day {milestone}. Tap to open your milestone.
          </Link>
        )}

        {/* Today's Message */}
        <Link to={`/day/${day}`} className="card block p-5 transition hover:brightness-[0.99]">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-sky">
            Today&rsquo;s message · {phaseForDay(day)} · Day {day} of 30
          </p>
          <h2 className="mt-1 font-display text-2xl text-ink">
            {today?.title ?? 'Just Today'}
          </h2>
          <p className="mt-2 line-clamp-2 text-grey">{today?.body_text ?? ''}</p>
          <span className="mt-3 inline-flex items-center gap-1 font-semibold text-blue-primary">
            Listen ▶
          </span>
        </Link>

        <div className="grid grid-cols-2 gap-3">
          <Link to="/inventory" className="btn-secondary">
            Evening inventory
          </Link>
          <Link to="/journal" className="btn-secondary">
            My journal
          </Link>
        </div>

        {/* Pinned emergency button — reachable in one tap from home. Spec §6. */}
        <EmergencyButton />
      </div>
    </AppLayout>
  )
}

function FollowUpCard({ onAnswer }: { onAnswer: () => void }) {
  // No scoring, no storage of the answer. Just acknowledgement. Spec §6.
  const words = ['Okay', 'Hanging in', 'Struggling', 'Better today']
  return (
    <div className="rounded-card bg-blue-tint p-4">
      <p className="leading-relaxed text-ink">
        Yesterday was hard. I&rsquo;m glad you&rsquo;re still here. How are you today?
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {words.map((w) => (
          <button
            key={w}
            onClick={onAnswer}
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-blue-primary ring-1 ring-blue-tint"
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  )
}
