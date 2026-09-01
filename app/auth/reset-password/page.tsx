"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    if (password.length < 8) return setError("La contraseña debe tener al menos 8 caracteres")
    if (password !== repeatPassword) return setError("Las contraseñas no coinciden")

    setIsLoading(true)
    try {
      const { error: updateError } = await createClient().auth.updateUser({ password })
      if (updateError) throw updateError
      router.push("/auth/login?message=password-updated")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "No pudimos actualizar tu contraseña")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="font-serif text-2xl">Nueva contraseña</CardTitle>
          <CardDescription>Elige una contraseña segura para tu cuenta.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid gap-2"><Label htmlFor="password">Contraseña</Label><Input id="password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} /></div>
            <div className="grid gap-2"><Label htmlFor="repeat-password">Repetir contraseña</Label><Input id="repeat-password" type="password" required value={repeatPassword} onChange={(event) => setRepeatPassword(event.target.value)} /></div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={isLoading}>{isLoading ? "Guardando..." : "Guardar contraseña"}</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
