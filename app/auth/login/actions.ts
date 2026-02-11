"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { createClient } from "@supabase/supabase-js"
import { getSupabaseConfig, SUPABASE_ACCESS_TOKEN_COOKIE, SUPABASE_REFRESH_TOKEN_COOKIE } from "@/lib/supabase/config"

function createServerAuthClient() {
  const { url, anonKey } = getSupabaseConfig()
  return createClient(url, anonKey)
}

async function persistSession(accessToken: string, refreshToken: string) {
  const cookieStore = await cookies()

  cookieStore.set(SUPABASE_ACCESS_TOKEN_COOKIE, accessToken, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60,
  })

  cookieStore.set(SUPABASE_REFRESH_TOKEN_COOKIE, refreshToken, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 14,
  })
}

export async function signInWithPassword(formData: FormData) {
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "").trim()

  if (!email || !password) {
    redirect("/auth/login?error=Completa+email+y+password")
  }

  const supabase = createServerAuthClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error || !data.session) {
    redirect(`/auth/login?error=${encodeURIComponent(error?.message || "No se pudo iniciar sesión")}`)
  }

  await persistSession(data.session.access_token, data.session.refresh_token)
  redirect("/perfil")
}

export async function signUpWithPassword(formData: FormData) {
  const email = String(formData.get("email") || "").trim()
  const password = String(formData.get("password") || "").trim()

  if (!email || !password || password.length < 8) {
    redirect("/auth/login?error=Usa+un+password+de+al+menos+8+caracteres")
  }

  const supabase = createServerAuthClient()
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
    },
  })

  if (error) {
    redirect(`/auth/login?error=${encodeURIComponent(error.message)}`)
  }

  redirect("/auth/login?success=Revisa+tu+correo+para+confirmar+tu+cuenta")
}

export async function signOut() {
  const cookieStore = await cookies()
  cookieStore.delete(SUPABASE_ACCESS_TOKEN_COOKIE)
  cookieStore.delete(SUPABASE_REFRESH_TOKEN_COOKIE)
  redirect("/")
}
