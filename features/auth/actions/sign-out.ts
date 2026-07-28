"use server"

import { redirect } from "next/navigation"

import { signOut } from "@/services/auth/auth-service"
import { ROUTES } from "@/lib/constants"

export async function signOutAction(): Promise<void> {
  await signOut()
  redirect(ROUTES.home)
}
