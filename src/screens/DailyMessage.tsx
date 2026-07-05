import { useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import AudioPlayer from '../components/AudioPlayer'
import EmergencyButton from '../components/EmergencyButton'
import Loading from '../components/Loading'
import { useProfile } from '../hooks/useProfile'
import {
  useProgramDay,
  useCompletedDays,
  useMarkDayComplete,
  audioUrl,
} from '../hooks/useContent'
import { programDay, phaseForDay } from '../lib/cleanDays'

export default function DailyMessage() {
  const navigate = useNavigate()
  const { day: dayParam } = useParams()
  const { data: profile } = useProfile()

  const requested = Number(dayParam)
  const maxDay = programDay(profile?.clean_date)
  // Never let someone jump ahead of where they are in the program.
  const day = Math.min(Math.max(1, requested || 1), maxDay)

  const { data: content, isLoading } = useProgramDay(day)
  const { data: completed } = useCompletedDays()
  const markComplete = useMarkDayComplete()
  const isDone = completed?.has(day)

  if (isLoading) return <Loading />

  return (
    <AppLayout nav>
      <div className="flex flex-col gap-5">
        <button onClick={() => navigate('/home')} className="link self-start text-sm">
          ← Home
        </button>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-sky">
            {phaseForDay(day)} · Day {day} of 30
          </p>
          <h1 className="mt-1 font-display text-3xl text-ink">{content?.title}</h1>
        </div>

        <AudioPlayer
          src={audioUrl(content?.audio_path)}
          onEnded={() => {
            if (!isDone) markComplete.mutate(day)
          }}
        />

        <p className="whitespace-pre-line text-lg leading-relaxed text-ink">
          {content?.body_text}
        </p>

        {requested > maxDay && (
          <p className="rounded-card bg-blue-tint p-3 text-sm text-grey">
            That day is still ahead of you. Here&rsquo;s where you are today — a day at a time.
          </p>
        )}

        <button
          onClick={() => markComplete.mutate(day)}
          disabled={isDone || markComplete.isPending}
          className={isDone ? 'btn-secondary' : 'btn-primary'}
        >
          {isDone ? '✓ Marked done for today' : 'Mark today complete'}
        </button>

        <EmergencyButton />
      </div>
    </AppLayout>
  )
}
