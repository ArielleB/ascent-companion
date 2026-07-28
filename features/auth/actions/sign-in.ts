"use server"

import { redirect } from "next/navigation"

import { signInSchema } from "@/features/auth/lib/auth-schemas"
import { signInWithPassword } from "@/services/auth/auth-service"
import { AppError } from "@/lib/errors"
import type { AuthActionState } from "@/types/auth"

function getSafeRedirectPath(value: FormDataEntryValue | null): string {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard"
  }

  return value
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  try {
    await signInWithPassword(parsed.data)
  } catch (error) {
    if (error instanceof AppError) {
      return { error: error.message }
    }

    return { error: "Something went wrong. Please try again." }
  }

  redirect(getSafeRedirectPath(formData.get("redirectTo")))
}
