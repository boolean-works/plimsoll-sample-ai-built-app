# Quillfern Studio — sample AI-built app

> **This repository is deliberately insecure.** It's a sample for [Plimsoll](https://plimsoll-ai-app-health-check.vercel.app), the health check for AI-built apps. Every key in it is fake and marked `EXAMPLE`; nothing here connects to a real service, and it is not deployed.

Quillfern Studio is a fictional yoga studio. This is its class-booking app as an AI app builder typically leaves it: it works in a demo, and it has the problems that break apps like it in real use.

- **`main`** — the app as generated.
- **`fixed`** — the same app after a review: secrets moved server-side, row-level security, auth checks, input validation, a verified payment webhook, prices from the database, tests, and current dependencies.

Scan either branch at Plimsoll to see the difference.
