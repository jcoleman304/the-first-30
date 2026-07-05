import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import AppLayout from '../components/AppLayout'
import EmergencyButton from '../components/EmergencyButton'
import Loading from '../components/Loading'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import type { Database } from '../lib/database.types'

type Entry = Database['public']['Tables']['journal_entries']['Row']

// Private free-write. RLS guarantees only this user can read these rows (spec §2, §7).
export default function Journal() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const [draft, setDraft] = useState('')

  const { data: entries, isLoading } = useQuery({
    queryKey: ['journal', user?.id],
    enabled: Boolean(user),
    queryFn: async (): Promise<Entry[]> => {
      const { data, error } = await supabase
        .from('journal_entries')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      return data ?? []
    },
  })

  const add = useMutation({
    mutationFn: async (content: string) => {
      const { error } = await supabase
        .from('journal_entries')
        .insert({ user_id: user!.id, content })
      if (error) throw error
    },
    onSuccess: () => {
      setDraft('')
      qc.invalidateQueries({ queryKey: ['journal', user?.id] })
    },
  })

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('journal_entries').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['journal', user?.id] }),
  })

  return (
    <AppLayout nav>
      <div className="flex flex-col gap-5">
        <div>
          <h1 className="font-display text-3xl text-ink">Journal</h1>
          <p className="mt-1 text-sm text-grey">
            Just for you. No one else can ever read this.
          </p>
        </div>

        <div className="card p-4">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={5}
            placeholder="Write whatever's on your mind…"
            className="field resize-none"
          />
          <button
            onClick={() => draft.trim() && add.mutate(draft.trim())}
            disabled={!draft.trim() || add.isPending}
            className="btn-primary mt-3 w-full"
          >
            {add.isPending ? 'Saving…' : 'Save entry'}
          </button>
        </div>

        {isLoading ? (
          <Loading />
        ) : entries && entries.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {entries.map((e) => (
              <li key={e.id} className="card p-4">
                <div className="flex items-start justify-between gap-3">
                  <time className="text-xs font-medium uppercase tracking-wide text-blue-sky">
                    {new Date(e.created_at).toLocaleString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </time>
                  <button
                    onClick={() => remove.mutate(e.id)}
                    className="text-xs text-grey underline"
                    aria-label="Delete entry"
                  >
                    Delete
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-line text-ink">{e.content}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-card bg-blue-tint p-4 text-center text-grey">
            Your first entry starts here. Even one line counts.
          </p>
        )}

        <EmergencyButton />
      </div>
    </AppLayout>
  )
}
