export type PrimaryPillar = "career" | "healthcare" | "learning" | "community"

export type Profile = {
  id: string
  display_name: string | null
  onboarding_completed: boolean
  primary_pillar: PrimaryPillar | null
  created_at: string
  updated_at: string
}

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: {
          id: string
          display_name?: string | null
          onboarding_completed?: boolean
          primary_pillar?: PrimaryPillar | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          display_name?: string | null
          onboarding_completed?: boolean
          primary_pillar?: PrimaryPillar | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
