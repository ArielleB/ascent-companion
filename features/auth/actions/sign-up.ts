"use server"

import { redirect } from "next/navigation"

import { signUpSchema } from "@/features/auth/lib/auth-schemas"
import { signUpWithPassword } from "@/services/auth/auth-service"
import { AppError } from "@/lib/errors"
import type { AuthActionState } from "@/types/auth"

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    displayName: formData.get("displayName"),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  try {
    const { sessionEstablished } = await signUpWithPassword(parsed.data)

    if (!sessionEstablished) {
      return {
        success:
          "Account created. Please check your email to confirm your account before signing in.",
      }
    }
  } catch (error) {
    if (error instanceof AppError) {
      return { error: error.message }
    }

    // TEMP: diagnose unexpected signup failures
    console.error("[signUpAction] unexpected error:", error)

    return { error: "Something went wrong. Please try again." }
  }

  redirect("/dashboard")
}
