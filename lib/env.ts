type SupabasePublicEnv = {
  url: string
  anonKey: string
}

function missingEnvMessage(keys: string[]): string {
  return `Missing environment variables: ${keys.join(", ")}. Copy .env.example to .env.local and configure Supabase.`
}

/** Public app origin used for auth email redirects (no trailing slash). */
export function getSiteUrl(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
  return siteUrl.replace(/\/$/, "")
}

export function getSupabasePublicEnv(): SupabasePublicEnv {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const missing: string[] = []
  if (!url) missing.push("NEXT_PUBLIC_SUPABASE_URL")
  if (!anonKey) missing.push("NEXT_PUBLIC_SUPABASE_ANON_KEY")

  if (missing.length > 0) {
    throw new Error(missingEnvMessage(missing))
  }

  return { url: url!, anonKey: anonKey! }
}

export function getSupabaseServiceRoleKey(): string {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!serviceRoleKey) {
    throw new Error(missingEnvMessage(["SUPABASE_SERVICE_ROLE_KEY"]))
  }

  return serviceRoleKey
}
