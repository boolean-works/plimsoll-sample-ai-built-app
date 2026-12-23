import { NextResponse } from "next/server"
import { z } from "zod"

const schema = z.object({ question: z.string().trim().min(1).max(500) })

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: "Ask a question." }, { status: 422 })
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: parsed.data.question }] }),
  })
  const data = await res.json()
  return NextResponse.json({ answer: data.choices?.[0]?.message?.content ?? "" })
}
