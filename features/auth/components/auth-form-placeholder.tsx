"use client"

import Link from "next/link"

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

type AuthFormPlaceholderProps = {
  mode: "login" | "signup"
}

export function AuthFormPlaceholder({ mode }: AuthFormPlaceholderProps) {
  const isSignup = mode === "signup"
  const submitLabel = isSignup ? "Create account" : "Log in"
  const alternateHref = isSignup ? ROUTES.login : ROUTES.signup
  const alternatePrompt = isSignup ? "Already have an account?" : "New to Ascent Companion?"
  const alternateAction = isSignup ? "Log in" : "Sign up"

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isSignup ? "Create your account" : "Welcome back"}</CardTitle>
        <CardDescription>
          Authentication is not wired yet. This form is a UI placeholder for the
          upcoming Supabase integration.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="space-y-4"
          aria-label={isSignup ? "Sign up form" : "Log in form"}
          onSubmit={(event) => event.preventDefault()}
        >
          {isSignup ? (
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Alex Rivera"
                disabled
              />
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
              disabled
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="••••••••"
              disabled
            />
          </div>

          <Button type="submit" className="w-full" disabled>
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
