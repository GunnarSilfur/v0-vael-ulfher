"use client"

import { createClient } from "@supabase/supabase-js"
import { getSupabaseConfig } from "@/lib/supabase/config"

export function createSupabaseBrowserClient() {
  const { url, anonKey } = getSupabaseConfig()
  return createClient(url, anonKey)
}
