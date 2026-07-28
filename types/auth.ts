import type { User } from "@supabase/supabase-js"

import type { Profile } from "@/types/database"

export type AuthUser = User

export type SessionUser = {
  id: string
  email: string | undefined
  displayName: string | null
}

export type AuthActionState = {
  error?: string
  success?: string
  fieldErrors?: Partial<Record<"email" | "password" | "displayName", string[]>>
}

export function toSessionUser(user: AuthUser, profile?: Profile | null): SessionUser {
  const metadataName =
    typeof user.user_metadata?.display_name === "string"
      ? user.user_metadata.display_name
      : null

  return {
    id: user.id,
    email: user.email,
    displayName: profile?.display_name ?? metadataName,
  }
}
