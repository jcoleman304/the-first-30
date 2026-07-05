import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'
import type { Database } from '../lib/database.types'

type ProgramRow = Database['public']['Tables']['program_content']['Row']
type MilestoneRow = Database['public']['Tables']['milestone_content']['Row']
type EmergencyRow = Database['public']['Tables']['emergency_content']['Row']
type StoryRow = Database['public']['Tables']['story_content']['Row']

export function useProgramDay(day: number) {
  return useQuery({
    queryKey: ['program', day],
    queryFn: async (): Promise<ProgramRow | null> => {
      const { data, error } = await supabase
        .from('program_content')
        .select('*')
        .eq('day_number', day)
        .maybeSingle()
      if (error) throw error
      return data
    },
  })
}

export function useMilestone(day: number) {
  return useQuery({
    queryKey: ['milestone', day],
    queryFn: async (): Promise<MilestoneRow | null> => {
      const { data, error } = await supabase
        .from('milestone_content')
        .select('*')
        .eq('day_number', day)
        .maybeSingle()
      if (error) throw error
      return data
    },
  })
}

export function useEmergencyContent() {
  return useQuery({
    queryKey: ['emergency'],
    queryFn: async (): Promise<Record<string, EmergencyRow>> => {
      const { data, error } = await supabase.from('emergency_content').select('*')
      if (error) throw error
      return Object.fromEntries((data ?? []).map((r) => [r.key, r]))
    },
  })
}

export function useStoryChapters() {
  return useQuery({
    queryKey: ['story'],
    queryFn: async (): Promise<StoryRow[]> => {
      const { data, error } = await supabase
        .from('story_content')
        .select('*')
        .order('chapter_order', { ascending: true })
      if (error) throw error
      return data ?? []
    },
  })
}

/** Set of program days the user has marked complete. */
export function useCompletedDays() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['daily_progress', user?.id],
    enabled: Boolean(user),
    queryFn: async (): Promise<Set<number>> => {
      const { data, error } = await supabase
        .from('daily_progress')
        .select('program_day')
        .eq('user_id', user!.id)
      if (error) throw error
      return new Set((data ?? []).map((r) => r.program_day))
    },
  })
}

export function useMarkDayComplete() {
  const { user } = useAuth()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (programDay: number) => {
      const { error } = await supabase
        .from('daily_progress')
        .upsert(
          { user_id: user!.id, program_day: programDay },
          { onConflict: 'user_id,program_day' },
        )
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['daily_progress', user?.id] }),
  })
}

/**
 * Resolve a Storage audio_path to a playable URL. Audio lives in the public
 * `audio` bucket; tables store only the path. Returns null when no audio is set.
 */
export function audioUrl(path: string | null | undefined): string | null {
  if (!path) return null
  const { data } = supabase.storage.from('audio').getPublicUrl(path)
  return data.publicUrl
}
