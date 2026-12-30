import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  service: z
    .string()
    .trim()
    .min(2, "Please select a service"),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters")
    .optional()
    .default(""),
  website: z.string().optional().default(""), // Honeypot field
});

export type ContactInput = z.infer<typeof contactSchema>;
