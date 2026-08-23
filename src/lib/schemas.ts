import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Please tell us your name'),
  email: z.email('Please enter a valid email'),
  budget: z.string().optional(),
  message: z.string().min(10, 'Tell us a little more about the project'),
})

export type ContactInput = z.infer<typeof contactSchema>
