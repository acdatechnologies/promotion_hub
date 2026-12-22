import { z } from "zod";

// Shared by the contact form (browser) and the server function that stores it.
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{6,18}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.string().trim().email("Please enter a valid email").max(200)]),
  business: z.string().trim().max(150),
  city: z.string().trim().max(100).optional().default(""),
  package: z.string().trim().max(40),
  message: z.string().trim().min(5, "Please tell us a little about what you need").max(2000),
  // Hidden field a person leaves empty.
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
