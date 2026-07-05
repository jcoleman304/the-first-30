import { useNavigate } from 'react-router-dom'

/**
 * The pinned "I NEED HELP RIGHT NOW" button. The ONLY red in the app.
 * One tap opens the emergency flow immediately — NO confirmation dialog (friction here
 * is harmful). Spec §6.
 */
export default function EmergencyButton() {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      onClick={() => navigate('/emergency')}
      className="w-full rounded-card bg-emergency px-5 py-4 text-center text-base font-bold
                 uppercase tracking-wide text-white shadow-md transition
                 hover:brightness-105 active:brightness-95
                 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2
                 focus-visible:outline-emergency"
    >
      I Need Help Right Now
    </button>
  )
}
