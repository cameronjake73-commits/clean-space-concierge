import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your name").max(100, "That name is too long");
const email = z
  .string()
  .trim()
  .min(1, "Please enter your email")
  .email("Please enter a valid email address")
  .max(255);
const phone = z
  .string()
  .trim()
  .min(1, "Please enter your phone number")
  .max(20, "That number is too long")
  .refine((v) => /^(\+?\d[\d\s()-]{8,17})$/.test(v), "Please enter a valid UK phone number");

export const enquirySchema = z.object({
  name,
  email,
  phone,
  address: z.string().trim().max(200).optional().or(z.literal("")),
  service: z.string().trim().max(100).optional().or(z.literal("")),
  when: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const applicationSchema = z.object({
  name,
  email,
  phone,
  area: z.string().trim().min(2, "Please tell us your area").max(100),
  experience: z.string().trim().min(5, "Please tell us about your experience").max(1000),
  availability: z.string().trim().min(2, "Please tell us your availability").max(500),
  drivingLicence: z.string().trim().max(20).optional().or(z.literal("")),
  ownVehicle: z.string().trim().max(20).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});
export type ApplicationInput = z.infer<typeof applicationSchema>;

/** Field-level errors keyed by field name, for inline messages. */
export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
