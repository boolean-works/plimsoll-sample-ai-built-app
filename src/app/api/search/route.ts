import { NextResponse } from "next/server"
import { pool } from "@/lib/db"

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").slice(0, 60)
  // A parameter, not string building: the search text can't change the query.
  const { rows } = await pool.query("select id, name, starts_at from classes where name ilike $1", [`%${q}%`])
  return NextResponse.json(rows)
}
