import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import AppLayout from '../components/AppLayout'
import EmergencyButton from '../components/EmergencyButton'
import Loading from '../components/Loading'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import { todayISO } from '../lib/cleanDays'

// Private nightly reflection. Saved per day, one row per user per date (RLS). Spec §5, §7.
const PROMPTS = [
  { key: 'grateful', label: 'One thing I’m grateful for today' },
  { key: 'hard', label: 'One thing that was hard' },
  { key: 'tomorrow', label: 'One thing I’ll do for myself tomorrow' },
] as const

type Responses = Record<string, string>

export default function EveningInventory() {
  const { user } = useAuth()
  const qc = useQueryClient()
  const today = todayISO()
  const [responses, setResponses] = useState<Responses>({})
  const [saved, setSaved] = useState(false)

  const { data: existing, isLoading } = useQuery({
    queryKey: ['inventory', user?.id, today],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('evening_inventory')
        .select('*')
        .eq('entry_date', today)
        .maybeSingle()
      if (error) throw error
      return data
    },
  })

  useEffect(() => {
    if (existing?.responses) setResponses(existing.responses as Responses)
  }, [existing])

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('evening_inventory').upsert(
        { user_id: user!.id, entry_date: today, responses },
        { onConflict: 'user_id,entry_date' },
      )
      if (error) throw error
    },
    onSuccess: () => {
      setSaved(true)
      qc.invalidateQueries({ queryKey: ['inventory', user?.id, today] })
    },
  })

  if (isLoading) return <Loading />

  return (
    <AppLayout nav>
      <div className="flex flex-col gap-5">
        <div>
          <h1 className="font-display text-3xl text-ink">Evening inventory</h1>
          <p className="mt-1 text-sm text-grey">
            A quiet look back at your day. Private to you.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {PROMPTS.map((p) => (
            <label key={p.key} className="card block p-4">
              <span className="text-sm font-semibold text-ink">{p.label}</span>
              <textarea
                rows={2}
                value={responses[p.key] ?? ''}
                onChange={(e) => {
                  setSaved(false)
                  setResponses((r) => ({ ...r, [p.key]: e.target.value }))
                }}
                className="field mt-2 resize-none"
              />
            </label>
          ))}
        </div>

        <p className="rounded-card bg-blue-tint p-3 text-xs leading-relaxed text-grey">
          This is a personal reflection, not medical or clinical advice. If something feels
          urgent, reach out using the help button below.
        </p>

        <button onClick={() => save.mutate()} disabled={save.isPending} className="btn-primary">
          {save.isPending ? 'Saving…' : saved ? '✓ Saved for today' : 'Save tonight’s inventory'}
        </button>

        <EmergencyButton />
      </div>
    </AppLayout>
  )
}
