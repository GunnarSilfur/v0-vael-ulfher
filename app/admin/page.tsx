import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login?error=Debes+iniciar+sesión")
  }

  const role = user.app_metadata?.role || user.user_metadata?.role

  if (role !== "admin") {
    redirect("/perfil?error=No+tienes+acceso+de+administrador")
  }

  const { count: totalOrders } = await supabase.from("orders").select("id", { count: "exact", head: true })

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto px-4 py-10 space-y-4">
        <h1 className="text-3xl font-serif">Panel admin</h1>
        <p>Total de órdenes registradas: {totalOrders || 0}</p>
      </main>
      <SiteFooter />
    </div>
  )
}
