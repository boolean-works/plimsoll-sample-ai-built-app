import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  const event = await req.json()
  if (event.type === "checkout.session.completed") {
    await supabase.from("bookings").update({ paid: true }).eq("session_id", event.data.object.id)
  }
  return NextResponse.json({ received: true })
}
