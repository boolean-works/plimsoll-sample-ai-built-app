import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  const body = await req.json()
  const { data, error } = await supabase.from("bookings").insert({
    class_id: body.classId,
    user_id: body.userId,
    name: body.name,
    email: body.email,
  })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
