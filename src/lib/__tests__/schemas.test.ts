import { describe, expect, it } from "vitest"
import { bookingSchema, checkoutSchema } from "../schemas"

describe("booking input", () => {
  it("accepts a valid booking", () => {
    expect(bookingSchema.safeParse({ classId: "3f2b8c1e-8d6a-4b7f-9c1d-2e5f6a7b8c9d", name: "Sam", email: "sam@example.com" }).success).toBe(true)
  })
  it("rejects a missing email", () => {
    expect(bookingSchema.safeParse({ classId: "3f2b8c1e-8d6a-4b7f-9c1d-2e5f6a7b8c9d", name: "Sam" }).success).toBe(false)
  })
  it("ignores any price the browser sends at checkout", () => {
    const parsed = checkoutSchema.parse({ classId: "3f2b8c1e-8d6a-4b7f-9c1d-2e5f6a7b8c9d", price: 0 })
    expect(parsed).not.toHaveProperty("price")
  })
})
