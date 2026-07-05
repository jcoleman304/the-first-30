import { useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import AudioPlayer from '../components/AudioPlayer'
import RisingSunCounter from '../components/RisingSunCounter'
import Wordmark from '../components/Wordmark'
import Loading from '../components/Loading'
import { useMilestone, audioUrl } from '../hooks/useContent'

const VALID = [7, 14, 21, 30]

export default function Milestone() {
  const navigate = useNavigate()
  const { day: dayParam } = useParams()
  const day = Number(dayParam)
  const { data: content, isLoading } = useMilestone(day)

  if (!VALID.includes(day)) {
    navigate('/home', { replace: true })
    return null
  }
  if (isLoading) return <Loading />

  const share = async () => {
    const text = `Day ${day} clean. Recovery begins here. — The First 30`
    try {
      if (navigator.share) {
        await navigator.share({ text })
      } else {
        await navigator.clipboard.writeText(text)
      }
    } catch {
      // user cancelled share — nothing to do
    }
  }

  return (
    <AppLayout>
      <div className="flex min-h-[80dvh] flex-col items-center justify-center gap-6 text-center">
        {/* Celebratory gold-accented milestone card */}
        <div className="w-full rounded-card bg-gradient-to-b from-gold/25 to-white p-6 ring-1 ring-gold/40">
          <Wordmark />
          <div className="my-4">
            <RisingSunCounter day={day} />
          </div>
          <h1 className="font-display text-2xl text-ink">{content?.title}</h1>
          <p className="mt-2 leading-relaxed text-grey">{content?.body_text}</p>
        </div>

        <div className="w-full">
          <AudioPlayer src={audioUrl(content?.audio_path)} title="A word for this milestone" />
        </div>

        <div className="flex w-full flex-col gap-3">
          <button onClick={share} className="btn-primary">
            Share my clean-day card
          </button>
          <button onClick={() => navigate('/home')} className="btn-secondary">
            Back to today
          </button>
        </div>
      </div>
    </AppLayout>
  )
}
