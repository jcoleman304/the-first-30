import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import Loading from '../components/Loading'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import { useProfile, useUpdateProfile } from '../hooks/useProfile'
import { todayISO } from '../lib/cleanDays'

export default function Settings() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const { data: profile, isLoading } = useProfile()
  const updateProfile = useUpdateProfile()

  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  if (isLoading) return <Loading />

  const setCleanDate = (date: string) => {
    if (date && date <= todayISO()) updateProfile.mutate({ clean_date: date })
  }

  const setReminder = (pref: 'email' | 'none') => updateProfile.mutate({ reminder_pref: pref })

  // Delete account & data: remove all user rows, then delete the auth user via an edge
  // function (service role). If that function is not deployed yet, we still wipe the data
  // and sign the user out, and surface a clear note. Spec §11.
  const deleteEverything = async () => {
    setDeleting(true)
    setDeleteError(null)
    try {
      const uid = user!.id
      await Promise.all([
        supabase.from('journal_entries').delete().eq('user_id', uid),
        supabase.from('evening_inventory').delete().eq('user_id', uid),
        supabase.from('daily_progress').delete().eq('user_id', uid),
      ])
      await supabase.from('profiles').delete().eq('id', uid)

      // Best-effort auth-user deletion via edge function (see README for deploy).
      const { error: fnError } = await supabase.functions.invoke('delete-account')
      if (fnError) {
        setDeleteError(
          'Your data was deleted. Your login could not be fully removed automatically — email support@thefirst30.app to finish, or it will be purged on schedule.',
        )
      }
      localStorage.clear()
      await signOut()
      navigate('/', { replace: true })
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : 'Could not delete. Try again.')
      setDeleting(false)
    }
  }

  return (
    <AppLayout nav>
      <div className="flex flex-col gap-6">
        <h1 className="font-display text-3xl text-ink">Settings</h1>

        <section className="card p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-grey">Account</h2>
          <p className="mt-2 text-ink">{user?.email}</p>
          <button onClick={() => signOut().then(() => navigate('/'))} className="link mt-3 text-sm">
            Log out
          </button>
        </section>

        <section className="card p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-grey">Clean date</h2>
          <input
            type="date"
            defaultValue={profile?.clean_date ?? todayISO()}
            max={todayISO()}
            onChange={(e) => setCleanDate(e.target.value)}
            className="field mt-2"
          />
          <p className="mt-2 text-xs text-grey">Your counter updates from this date.</p>
        </section>

        <section className="card p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-grey">
            Daily reminder
          </h2>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => setReminder('email')}
              className={profile?.reminder_pref === 'email' ? 'btn-primary flex-1' : 'btn-secondary flex-1'}
            >
              Email me
            </button>
            <button
              onClick={() => setReminder('none')}
              className={profile?.reminder_pref === 'none' ? 'btn-primary flex-1' : 'btn-secondary flex-1'}
            >
              No reminders
            </button>
          </div>
          <p className="mt-2 text-xs text-grey">
            A gentle morning nudge to hear the day’s message.
          </p>
        </section>

        <section className="card p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-grey">Legal</h2>
          <div className="mt-2 flex flex-col gap-1 text-sm">
            <Link to="/legal/terms" className="link">
              Terms of Service
            </Link>
            <Link to="/legal/privacy" className="link">
              Privacy Policy
            </Link>
          </div>
        </section>

        <section className="rounded-card border border-emergency/30 p-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-emergency">
            Delete account &amp; data
          </h2>
          <p className="mt-2 text-sm text-grey">
            This permanently erases your journal, inventory, progress, and account. It can’t be
            undone.
          </p>
          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className="mt-3 text-sm font-semibold text-emergency underline"
            >
              Delete everything
            </button>
          ) : (
            <div className="mt-3 flex flex-col gap-2">
              <p className="text-sm font-semibold text-ink">Are you sure? This is permanent.</p>
              <div className="flex gap-2">
                <button
                  onClick={deleteEverything}
                  disabled={deleting}
                  className="flex-1 rounded-card bg-emergency px-4 py-3 font-semibold text-white disabled:opacity-50"
                >
                  {deleting ? 'Deleting…' : 'Yes, delete everything'}
                </button>
                <button onClick={() => setConfirmDelete(false)} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </div>
          )}
          {deleteError && <p className="mt-2 text-xs text-emergency">{deleteError}</p>}
        </section>
      </div>
    </AppLayout>
  )
}
