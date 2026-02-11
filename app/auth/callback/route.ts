import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { getSupabaseConfig, SUPABASE_ACCESS_TOKEN_COOKIE, SUPABASE_REFRESH_TOKEN_COOKIE } from "@/lib/supabase/config"

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")

  if (!code) {
    return NextResponse.redirect(new URL("/auth/login?error=Código+inválido", request.url))
  }

  const { url, anonKey } = getSupabaseConfig()
  const supabase = createClient(url, anonKey)

  const { data, error } = await supabase.auth.exchangeCodeForSession(code)

  if (error || !data.session) {
    return NextResponse.redirect(new URL(`/auth/login?error=${encodeURIComponent(error?.message || "No se pudo validar tu sesión")}`, request.url))
  }

  const response = NextResponse.redirect(new URL("/perfil", request.url))
  response.cookies.set(SUPABASE_ACCESS_TOKEN_COOKIE, data.session.access_token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  })
  response.cookies.set(SUPABASE_REFRESH_TOKEN_COOKIE, data.session.refresh_token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  })

  return response
}
