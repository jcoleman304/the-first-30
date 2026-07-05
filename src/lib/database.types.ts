// Hand-authored to match supabase/migrations/0001_init.sql.
// Regenerate with `supabase gen types typescript` once the CLI is wired up.
// Each table carries `Relationships: []` and the schema carries the keys supabase-js
// expects (Views/Functions/Enums/CompositeTypes) so the typed client resolves correctly.

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

type ProfileRow = {
  id: string
  clean_date: string | null
  current_program_day: number
  age_confirmed: boolean
  terms_accepted_at: string | null
  reminder_pref: 'email' | 'none'
  created_at: string
}
type JournalRow = { id: string; user_id: string; content: string; created_at: string }
type InventoryRow = {
  id: string
  user_id: string
  entry_date: string
  responses: Json
  created_at: string
}
type ProgressRow = { id: string; user_id: string; program_day: number; completed_at: string }
type ProgramRow = {
  day_number: number
  phase: string
  title: string
  body_text: string
  audio_path: string | null
}
type MilestoneRow = {
  day_number: number
  title: string
  body_text: string
  audio_path: string | null
}
type EmergencyRow = {
  key: 'immediate' | 'path1' | 'path3' | 'followup'
  title: string
  body_text: string
  audio_path: string | null
}
type StoryRow = {
  chapter_order: number
  title: string
  audio_path: string | null
  is_sensitive: boolean
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow
        Insert: { id: string } & Partial<Omit<ProfileRow, 'id'>>
        Update: Partial<ProfileRow>
        Relationships: []
      }
      journal_entries: {
        Row: JournalRow
        Insert: { user_id: string; content: string; id?: string; created_at?: string }
        Update: Partial<JournalRow>
        Relationships: []
      }
      evening_inventory: {
        Row: InventoryRow
        Insert: {
          user_id: string
          entry_date: string
          responses: Json
          id?: string
          created_at?: string
        }
        Update: Partial<InventoryRow>
        Relationships: []
      }
      daily_progress: {
        Row: ProgressRow
        Insert: { user_id: string; program_day: number; id?: string; completed_at?: string }
        Update: Partial<ProgressRow>
        Relationships: []
      }
      program_content: {
        Row: ProgramRow
        Insert: ProgramRow
        Update: Partial<ProgramRow>
        Relationships: []
      }
      milestone_content: {
        Row: MilestoneRow
        Insert: MilestoneRow
        Update: Partial<MilestoneRow>
        Relationships: []
      }
      emergency_content: {
        Row: EmergencyRow
        Insert: EmergencyRow
        Update: Partial<EmergencyRow>
        Relationships: []
      }
      story_content: {
        Row: StoryRow
        Insert: StoryRow
        Update: Partial<StoryRow>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
