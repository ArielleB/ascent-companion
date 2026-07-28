import { AppError } from "@/lib/errors"
import { createClient } from "@/lib/supabase/server"
import type { Profile } from "@/types/database"

export async function getProfileByUserId(userId: string): Promise<Profile | null> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("profiles")
    .select("id, display_name, onboarding_completed, primary_pillar, created_at, updated_at")
    .eq("id", userId)
    .maybeSingle()

  if (error) {
    // TEMP: diagnose profile load failures
    console.error("[getProfileByUserId]", error)
    throw new AppError("INTERNAL_ERROR", "Could not load profile.", 500)
  }

  return data
}

export async function getProfileDisplayName(userId: string): Promise<string | null> {
  const profile = await getProfileByUserId(userId)
  return profile?.display_name ?? null
}
