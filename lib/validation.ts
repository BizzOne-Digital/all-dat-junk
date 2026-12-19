import { z } from "zod";
import { serviceSlugs } from "@/data/services";

/** Strip control characters and HTML angle brackets, collapse whitespace, trim. */
export function sanitizeText(value: string, multiline = false) {
  let v = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[<>]/g, "");
  v = multiline ? v.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n") : v.replace(/\s+/g, " ");
  return v.trim();
}

const text = (label: string, min: number, max: number) =>
  z
    .string({ error: `${label} is required.` })
    .transform((v) => sanitizeText(v))
    .pipe(
      z
        .string()
        .min(min, min <= 1 ? `${label} is required.` : `${label} must be at least ${min} characters.`)
        .max(max, `${label} must be ${max} characters or fewer.`),
    );

const longText = (label: string, min: number, max: number) =>
  z
    .string({ error: `${label} is required.` })
    .transform((v) => sanitizeText(v, true))
    .pipe(
      z
        .string()
        .min(min, `Please share a few more details (at least ${min} characters).`)
        .max(max, `${label} must be ${max} characters or fewer.`),
    );

const email = z
  .string({ error: "Email address is required." })
  .trim()
  .toLowerCase()
  .pipe(z.email("Please enter a valid email address.").max(254));

const phone = z
  .string({ error: "Phone number is required." })
  .trim()
  .refine((v) => /^[+()\d\s.-]{7,20}$/.test(v) && v.replace(/\D/g, "").length >= 10, {
    message: "Please enter a valid phone number.",
  });

/** Anti-spam fields shared by both forms. */
const antiSpam = {
  website: z.string().max(0, "Spam detected.").optional().default(""),
  startedAt: z.coerce.number().optional(),
};

export const quoteSchema = z.object({
  fullName: text("Full name", 2, 100),
  email,
  phone,
  service: z.enum(serviceSlugs, { error: "Please select a service." }),
  propertyType: z.enum(["residential", "commercial"], { error: "Please select a property type." }),
  serviceAddress: text("Service address", 5, 200),
  city: text("City", 2, 100),
  zipCode: z
    .string({ error: "ZIP code is required." })
    .trim()
    .regex(/^\d{5}(-\d{4})?$/, "Please enter a valid 5-digit ZIP code."),
  preferredDate: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => v === "" || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))), {
      message: "Please enter a valid date.",
    }),
  projectDetails: longText("Project details", 10, 3000),
  ...antiSpam,
});

export const contactSchema = z.object({
  fullName: text("Full name", 2, 100),
  email,
  phone,
  subject: text("Subject", 3, 150),
  message: longText("Message", 10, 3000),
  ...antiSpam,
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
