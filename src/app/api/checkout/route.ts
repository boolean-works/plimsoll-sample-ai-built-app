import Stripe from "stripe"
import { NextResponse } from "next/server"
import { userClient } from "@/lib/supabase"
import { checkoutSchema } from "@/lib/schemas"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const supabase = await userClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Sign in to pay." }, { status: 401 })

  const parsed = checkoutSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: "Unknown class." }, { status: 422 })

  // The price comes from the database, not from the browser.
  const { data: cls } = await supabase.from("classes").select("name, price").eq("id", parsed.data.classId).single()
  if (!cls) return NextResponse.json({ error: "Unknown class." }, { status: 404 })

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    line_items: [{ price_data: { currency: "gbp", product_data: { name: cls.name }, unit_amount: cls.price }, quantity: 1 }],
    metadata: { class_id: parsed.data.classId, user_id: user.id },
    success_url: `${process.env.SITE_URL}/booked`,
    cancel_url: `${process.env.SITE_URL}/classes`,
  })
  return NextResponse.json({ url: session.url })
}
