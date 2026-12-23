"use client"

import { useState } from "react"

/** The model is called from the server; the browser never sees the key. */
export function AskTheStudio() {
  const [answer, setAnswer] = useState("")
  async function ask(question: string) {
    const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question }) })
    setAnswer((await res.json()).answer)
  }
  return (
    <div>
      <button onClick={() => ask("What should I bring to my first class?")}>Ask the studio</button>
      <p>{answer}</p>
    </div>
  )
}
