import Stripe from "stripe"
import { NextResponse } from "next/server"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: Request) {
  const body = await req.json()
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price_data: { currency: "gbp", product_data: { name: body.className }, unit_amount: body.price * 100 }, quantity: 1 }],
    success_url: `${req.headers.get("origin")}/booked`,
    cancel_url: `${req.headers.get("origin")}/classes`,
  })
  return NextResponse.json({ url: session.url })
}
