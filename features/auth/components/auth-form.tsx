"use client"

import Link from "next/link"
import { useActionState } from "react"

import { signInAction } from "@/features/auth/actions/sign-in"
import { signUpAction } from "@/features/auth/actions/sign-up"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ROUTES } from "@/lib/constants"
import type { AuthActionState } from "@/types/auth"

const INITIAL_STATE: AuthActionState = {}

type AuthFormProps = {
  mode: "login" | "signup"
  redirectTo?: string
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null

  return (
    <p className="text-sm text-destructive" role="alert">
      {message}
    </p>
  )
}

export function AuthForm({ mode, redirectTo }: AuthFormProps) {
  const isSignup = mode === "signup"
  const action = isSignup ? signUpAction : signInAction
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE)

  const submitLabel = pending
    ? isSignup
      ? "Creating account..."
      : "Signing in..."
    : isSignup
      ? "Create account"
      : "Log in"

  const alternateHref = isSignup ? ROUTES.login : ROUTES.signup
  const alternatePrompt = isSignup ? "Already have an account?" : "New to Ascent Companion?"
  const alternateAction = isSignup ? "Log in" : "Sign up"

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isSignup ? "Create your account" : "Welcome back"}</CardTitle>
        <CardDescription>
          {isSignup
            ? "Create an account to access your dashboard and coaching tools."
            : "Sign in to access your coaching conversations and career dashboard."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="space-y-4"
          aria-label={isSignup ? "Sign up form" : "Log in form"}
          action={formAction}
          noValidate
        >
          {!isSignup && redirectTo ? (
            <input type="hidden" name="redirectTo" value={redirectTo} />
          ) : null}

          {state.error ? (
            <div
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              role="alert"
            >
              {state.error}
            </div>
          ) : null}

          {state.success ? (
            <div
              className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-foreground"
              role="status"
            >
              {state.success}
            </div>
          ) : null}

          {isSignup ? (
            <div className="space-y-2">
              <Label htmlFor="displayName">Full name</Label>
              <Input
                id="displayName"
                name="displayName"
                type="text"
                autoComplete="name"
                placeholder="Alex Rivera"
                aria-invalid={Boolean(state.fieldErrors?.displayName)}
                aria-describedby={
                  state.fieldErrors?.displayName ? "displayName-error" : undefined
                }
                required
              />
              <FieldError
                message={state.fieldErrors?.displayName?.[0]}
              />
              {state.fieldErrors?.displayName ? (
                <span id="displayName-error" className="sr-only">
                  {state.fieldErrors.displayName[0]}
                </span>
              ) : null}
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(state.fieldErrors?.email)}
              aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
              required
            />
            <FieldError message={state.fieldErrors?.email?.[0]} />
            {state.fieldErrors?.email ? (
              <span id="email-error" className="sr-only">
                {state.fieldErrors.email[0]}
              </span>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="••••••••"
              aria-invalid={Boolean(state.fieldErrors?.password)}
              aria-describedby={
                state.fieldErrors?.password ? "password-error" : undefined
              }
              required
            />
            <FieldError message={state.fieldErrors?.password?.[0]} />
            {state.fieldErrors?.password ? (
              <span id="password-error" className="sr-only">
                {state.fieldErrors.password[0]}
              </span>
            ) : null}
          </div>

          <Button type="submit" className="w-full" disabled={pending}>
            {submitLabel}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t-0 bg-transparent">
        <p className="text-sm text-muted-foreground">
          {alternatePrompt}{" "}
          <Link
            href={alternateHref}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {alternateAction}
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
