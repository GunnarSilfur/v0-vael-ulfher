import { redirect } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { createSupabaseServerClient } from "@/lib/supabase/server"
import { createOrder } from "@/app/checkout/actions"

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login?error=Debes+iniciar+sesión")
  }

  const { data: cartItems } = await supabase.from("cart_items").select("quantity, product_id, products(price)").eq("user_id", user.id)

  const totalAmount =
    cartItems?.reduce((acc: number, item: any) => {
      const price = item.products?.price || 0
      return acc + price * item.quantity
    }, 0) || 0

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 container mx-auto max-w-2xl px-4 py-10 space-y-6">
        <h1 className="text-3xl font-serif">Checkout seguro</h1>
        {params.error && <p className="rounded bg-destructive/10 p-3 text-sm text-destructive">{params.error}</p>}

        <form action={createOrder} className="space-y-4 rounded border p-4">
          <label className="block text-sm">
            Dirección de envío
            <textarea
              required
              name="shippingAddress"
              minLength={10}
              maxLength={250}
              className="mt-1 w-full rounded border bg-background px-3 py-2"
              placeholder="Calle, ciudad, código postal, país"
            />
          </label>

          <input type="hidden" name="totalAmount" value={totalAmount} />

          <div className="rounded bg-muted p-3 text-sm">
            Total calculado por servidor: <strong>${totalAmount.toFixed(2)}</strong>
          </div>

          <Button type="submit" disabled={totalAmount <= 0}>
            Confirmar orden
          </Button>
        </form>
      </main>
      <SiteFooter />
    </div>
  )
}
