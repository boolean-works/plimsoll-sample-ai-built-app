import Stripe from "stripe"
import { NextResponse } from "next/server"
import { adminClient } from "@/lib/supabase"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  // Verify the signature against the raw body: anyone can POST JSON to this URL.
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature")!, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 })
  }
  if (event.type === "checkout.session.completed") {
    await adminClient().from("bookings").update({ paid: true }).eq("session_id", event.data.object.id)
  }
  return NextResponse.json({ received: true })
}
