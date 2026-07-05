import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'
import type { Database } from '../lib/database.types'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

/**
 * Loads the current user's profile row. Returns `null` (not an error) when the row
 * doesn't exist yet — that's the signal the user still needs onboarding.
 */
export function useProfile() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['profile', user?.id],
    enabled: Boolean(user),
    queryFn: async (): Promise<Profile | null> => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user!.id)
        .maybeSingle()
      if (error) throw error
      return data
    },
  })
}

export function useUpdateProfile() {
  const { user } = useAuth()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (patch: ProfileUpdate) => {
      // Upsert so onboarding can create the row and later screens can update it.
      const { data, error } = await supabase
        .from('profiles')
        .upsert({ id: user!.id, ...patch })
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: (data) => {
      // Write the returned row straight into the cache so guards (e.g. RequireOnboarded)
      // read fresh data immediately — avoids a stale-while-revalidate redirect race where
      // the guard runs before the background refetch lands.
      qc.setQueryData(['profile', user?.id], data)
      qc.invalidateQueries({ queryKey: ['profile', user?.id] })
    },
  })
}
