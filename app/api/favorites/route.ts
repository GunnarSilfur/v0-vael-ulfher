import { NextResponse } from "next/server"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export async function GET() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { data, error } = await supabase.from("favorites").select("product_id").eq("user_id", user.id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ favorites: data })
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const productId = Number(body.productId)

  if (!productId || !Number.isInteger(productId)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 422 })
  }

  const { error } = await supabase.from("favorites").upsert(
    {
      user_id: user.id,
      product_id: productId,
    },
    { onConflict: "user_id,product_id" },
  )

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const productId = Number(body.productId)

  if (!productId || !Number.isInteger(productId)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 422 })
  }

  const { error } = await supabase.from("favorites").delete().eq("user_id", user.id).eq("product_id", productId)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ ok: true })
}
