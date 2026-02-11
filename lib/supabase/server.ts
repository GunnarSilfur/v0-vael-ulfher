import { cookies } from "next/headers"
import { createClient } from "@supabase/supabase-js"
import { getSupabaseConfig, SUPABASE_ACCESS_TOKEN_COOKIE, SUPABASE_REFRESH_TOKEN_COOKIE } from "@/lib/supabase/config"

export async function createSupabaseServerClient() {
  const cookieStore = await cookies()
  const { url, anonKey } = getSupabaseConfig()
  const accessToken = cookieStore.get(SUPABASE_ACCESS_TOKEN_COOKIE)?.value
  const refreshToken = cookieStore.get(SUPABASE_REFRESH_TOKEN_COOKIE)?.value

  const supabase = createClient(url, anonKey)

  if (accessToken && refreshToken) {
    await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    })
  }

  return supabase
}

export async function getServerUser() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user
}

export async function requireServerUser() {
  const user = await getServerUser()

  if (!user) {
    throw new Error("Unauthorized")
  }

  return user
}
