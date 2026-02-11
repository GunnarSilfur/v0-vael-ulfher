"use server"

import { redirect } from "next/navigation"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function createOrder(formData: FormData) {
  const shippingAddress = String(formData.get("shippingAddress") || "").trim()
  const totalAmount = Number(formData.get("totalAmount") || 0)

  if (!shippingAddress || totalAmount <= 0) {
    redirect("/checkout?error=Datos+de+checkout+inválidos")
  }

  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login?error=Debes+iniciar+sesión")
  }

  const { error } = await supabase.from("orders").insert({
    user_id: user.id,
    status: "pending",
    shipping_address: shippingAddress,
    total_amount: totalAmount,
  })

  if (error) {
    redirect(`/checkout?error=${encodeURIComponent(error.message)}`)
  }

  redirect("/perfil?success=Orden+creada")
}
