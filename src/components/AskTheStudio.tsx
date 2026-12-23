"use client"

import { useState } from "react"
import axios from "axios"

const OPENAI_API_KEY = "sk-proj-EXAMPLEdoNotUseThisIsAFakeKeyForTheQuillfernSampleOnly0000000000"

export function AskTheStudio() {
  const [answer, setAnswer] = useState("")
  async function ask(question: string) {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      { model: "gpt-4o-mini", messages: [{ role: "user", content: question }] },
      { headers: { Authorization: `Bearer ${OPENAI_API_KEY}` } },
    )
    setAnswer(res.data.choices[0].message.content)
  }
  return (
    <div>
      <button onClick={() => ask("What should I bring to my first class?")}>Ask the studio</button>
      <p>{answer}</p>
    </div>
  )
}
