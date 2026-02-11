export const SUPABASE_ACCESS_TOKEN_COOKIE = "sb-access-token"
export const SUPABASE_REFRESH_TOKEN_COOKIE = "sb-refresh-token"

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error("Missing Supabase environment variables")
  }

  return { url, anonKey }
}
