import { NextResponse } from "next/server"
import { userClient } from "@/lib/supabase"
import { bookingSchema } from "@/lib/schemas"

export async function POST(req: Request) {
  const supabase = await userClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Sign in to book." }, { status: 401 })

  const parsed = bookingSchema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: "Check the booking details." }, { status: 422 })

  // The user id comes from the session, never from the request body.
  const { data, error } = await supabase
    .from("bookings")
    .insert({ class_id: parsed.data.classId, user_id: user.id, name: parsed.data.name, email: parsed.data.email })
    .select()
    .single()
  if (error) return NextResponse.json({ error: "Couldn't save the booking." }, { status: 500 })
  return NextResponse.json(data)
}
