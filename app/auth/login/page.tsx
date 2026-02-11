import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { signInWithPassword, signUpWithPassword } from "@/app/auth/login/actions"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; success?: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-16 max-w-xl">
        <h1 className="text-3xl font-serif mb-6">Acceso a tu cuenta</h1>

        {params.error && <p className="mb-4 rounded bg-destructive/10 p-3 text-sm text-destructive">{params.error}</p>}
        {params.success && <p className="mb-4 rounded bg-emerald-500/10 p-3 text-sm text-emerald-700">{params.success}</p>}

        <div className="grid gap-8">
          <form action={signInWithPassword} className="space-y-4 rounded border p-4">
            <h2 className="font-semibold">Iniciar sesión</h2>
            <input
              type="email"
              name="email"
              required
              placeholder="correo@ejemplo.com"
              className="w-full rounded border bg-background px-3 py-2"
            />
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full rounded border bg-background px-3 py-2"
            />
            <Button type="submit" className="w-full">
              Entrar
            </Button>
          </form>

          <form action={signUpWithPassword} className="space-y-4 rounded border p-4">
            <h2 className="font-semibold">Crear cuenta</h2>
            <input
              type="email"
              name="email"
              required
              placeholder="correo@ejemplo.com"
              className="w-full rounded border bg-background px-3 py-2"
            />
            <input
              type="password"
              name="password"
              required
              minLength={8}
              placeholder="mínimo 8 caracteres"
              className="w-full rounded border bg-background px-3 py-2"
            />
            <Button type="submit" variant="outline" className="w-full bg-transparent">
              Registrarme
            </Button>
          </form>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          Al continuar aceptas nuestros <Link href="/terms" className="underline">términos</Link>.
        </p>
      </main>
      <SiteFooter />
    </div>
  )
}
