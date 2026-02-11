import Link from "next/link"
import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { signOut } from "@/app/auth/login/actions"

export default async function PerfilPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login?error=Debes+iniciar+sesión")
  }

  const [{ data: favorites }, { data: cart }, { data: orders }] = await Promise.all([
    supabase.from("favorites").select("product_id").eq("user_id", user.id),
    supabase.from("cart_items").select("id, product_id, quantity").eq("user_id", user.id),
    supabase.from("orders").select("id, status, total_amount, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
  ])

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto max-w-4xl px-4 py-10 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif">Tu perfil</h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          <form action={signOut}>
            <Button type="submit" variant="outline">
              Cerrar sesión
            </Button>
          </form>
        </div>

        <section className="rounded border p-4">
          <h2 className="font-semibold mb-2">Resumen</h2>
          <ul className="text-sm space-y-1">
            <li>Favoritos: {favorites?.length || 0}</li>
            <li>Items en carrito remoto: {cart?.length || 0}</li>
            <li>Órdenes recientes: {orders?.length || 0}</li>
          </ul>
        </section>

        <section className="rounded border p-4">
          <h2 className="font-semibold mb-2">Acciones rápidas</h2>
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/checkout">Ir a checkout</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/shop">Seguir comprando</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
