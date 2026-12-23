import { z } from "zod"

export const bookingSchema = z.object({
  classId: z.uuid(),
  name: z.string().trim().min(1).max(80),
  email: z.email(),
})

export const checkoutSchema = z.object({ classId: z.uuid() })
