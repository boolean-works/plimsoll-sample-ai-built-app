import { NextResponse } from "next/server"
import { userClient } from "@/lib/supabase"

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const supabase = await userClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 })
  const { id } = await params
  // Row-level security only lets staff delete classes (see 0002_rls.sql).
  const { error } = await supabase.from("classes").delete().eq("id", id)
  if (error) return NextResponse.json({ error: "Not allowed." }, { status: 403 })
  return NextResponse.json({ ok: true })
}
