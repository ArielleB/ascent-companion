import { AppError } from "@/lib/errors"
import { getSiteUrl } from "@/lib/env"
import { ROUTES } from "@/lib/constants"
import { createClient } from "@/lib/supabase/server"
import type { SignInInput, SignUpInput } from "@/features/auth/lib/auth-schemas"
import type { AuthUser } from "@/types/auth"

function mapAuthError(message: string): string {
  const normalized = message.toLowerCase()

  if (normalized.includes("invalid login credentials")) {
    return "Email or password is incorrect."
  }

  if (normalized.includes("user already registered")) {
    return "An account with this email already exists."
  }

  if (normalized.includes("password")) {
    return "Password does not meet requirements."
  }

  return "Something went wrong. Please try again."
}

export async function signInWithPassword(input: SignInInput): Promise<void> {
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  })

  if (error) {
    throw new AppError("AUTH_ERROR", mapAuthError(error.message), 401)
  }
}

export type SignUpResult = {
  sessionEstablished: boolean
}

export async function signUpWithPassword(input: SignUpInput): Promise<SignUpResult> {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      emailRedirectTo: `${getSiteUrl()}${ROUTES.authCallback}`,
      data: {
        display_name: input.displayName,
      },
    },
  })

  if (error) {
    // TEMP: diagnose signup failures
    console.error("[signUpWithPassword] supabase.auth.signUp error:", error)
    throw new AppError("AUTH_ERROR", mapAuthError(error.message), 400)
  }

  if (!data.user) {
    // TEMP: diagnose missing user with no error
    console.error("[signUpWithPassword] signUp returned no user:", {
      user: data.user,
      session: data.session,
    })
    throw new AppError(
      "AUTH_ERROR",
      "Something went wrong. Please try again.",
      400,
    )
  }

  // Confirm email enabled: user is created but session is null until confirmation.
  return { sessionEstablished: Boolean(data.session) }
}

export async function signOut(): Promise<void> {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()

  if (error) {
    throw new AppError("AUTH_ERROR", "Could not sign out. Please try again.", 500)
  }
}

export async function getAuthenticatedUser(): Promise<AuthUser | null> {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    return null
  }

  return user
}
