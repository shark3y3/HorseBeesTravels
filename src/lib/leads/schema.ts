import { z } from "zod";

export const ALLOWED_SERVICES = ["holidays", "flights", "stays", "groups", "other"] as const;
export const BUDGET_RANGES = [
  "Under 1 lakh",
  "1-3 lakh",
  "3-5 lakh",
  "5-10 lakh",
  "10 lakh+",
  "Not sure",
] as const;

const cleanText = (max: number) =>
  z
    .string()
    .trim()
    .transform((value) => value.replace(/[\u0000-\u001F\u007F]/g, "").trim())
    .pipe(z.string().max(max));

export function normalisePhone(value: string) {
  const trimmed = value.trim();
  const hasAllowedCharacters = /^[+\d\s\-().]+$/.test(trimmed);
  if (!hasAllowedCharacters) return "";

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return "";
  return `+${digits}`;
}

export const enquirySchema = z
  .object({
    firstName: cleanText(80).pipe(z.string().min(1, "Enter your first name")),
    lastName: cleanText(80).pipe(z.string().min(1, "Enter your last name")),
    email: cleanText(254).pipe(z.email("Enter a valid email address")),
    phone: cleanText(30).transform((value) => normalisePhone(value)),
    company: cleanText(120).optional().or(z.literal("")),
    services: z
      .array(z.enum(ALLOWED_SERVICES))
      .min(1, "Choose at least one service")
      .max(5),
    destination: cleanText(160).optional().or(z.literal("")),
    travelStart: z.string().optional().or(z.literal("")),
    travelEnd: z.string().optional().or(z.literal("")),
    datesFlexible: z.boolean(),
    travellers: z.coerce
      .number()
      .int("Enter a whole number")
      .min(1, "Enter at least 1 traveller")
      .max(500, "Maximum 500 travellers")
      .optional()
      .or(z.literal("")),
    budgetRange: z.enum(BUDGET_RANGES).optional().or(z.literal("")),
    message: cleanText(2000).optional().or(z.literal("")),
    consent: z.literal(true, { error: "Consent is required" }),
    honeypot: z.string().max(100).optional(),
    renderedAt: z.string().datetime(),
    turnstileToken: z.string().min(1, "Complete the security check"),
    sourcePage: cleanText(200).optional().or(z.literal("")),
    utmSource: cleanText(120).optional().or(z.literal("")),
    utmMedium: cleanText(120).optional().or(z.literal("")),
    utmCampaign: cleanText(120).optional().or(z.literal("")),
  })
  .superRefine((values, ctx) => {
    if (!values.phone) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Enter a valid international phone number",
      });
    }

    if (values.travelStart && values.travelEnd) {
      const start = new Date(`${values.travelStart}T00:00:00Z`);
      const end = new Date(`${values.travelEnd}T00:00:00Z`);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        ctx.addIssue({ code: "custom", path: ["travelStart"], message: "Enter valid travel dates" });
      } else if (end < start) {
        ctx.addIssue({ code: "custom", path: ["travelEnd"], message: "End date must be on or after start date" });
      }
    }

    for (const [field, value] of [
      ["travelStart", values.travelStart],
      ["travelEnd", values.travelEnd],
    ] as const) {
      if (!value) continue;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        ctx.addIssue({ code: "custom", path: [field], message: "Enter a valid date" });
      }
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;
