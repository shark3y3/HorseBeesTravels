import { z } from "zod";

const slug = z
  .string()
  .trim()
  .min(1, "Enter a slug.")
  .max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens.");

const baseFields = {
  title: z.string().trim().min(1).max(160),
  slug,
  sort_order: z.coerce.number().int().min(-100000).max(100000),
  is_published: z.boolean(),
};

export const postFormSchema = z.object({
  ...baseFields,
  category: z.string().trim().min(1).max(80),
  excerpt: z.string().trim().min(1).max(500),
  body: z.string().trim().min(1).max(30000),
});

export const serviceFormSchema = z.object({
  ...baseFields,
  summary: z.string().trim().min(1).max(240),
  description: z.string().trim().min(1).max(5000),
  image_key: z.string().trim().min(1).max(80),
});

export const officeFormSchema = z.object({
  name: z.string().trim().min(1).max(120),
  city: z.string().trim().min(1).max(120),
  country: z.string().trim().min(1).max(120),
  country_code: z.string().regex(/^\d{3}$/, "Use a three-digit ISO 3166-1 numeric code."),
  address: z.string().trim().min(1).max(500),
  email: z.email(),
  phone: z.string().trim().max(40).optional(),
  sort_order: z.coerce.number().int().min(-100000).max(100000),
  is_published: z.boolean(),
});

export const statFormSchema = z.object({
  label: z.string().trim().min(1).max(120),
  value: z.coerce.number().finite().min(0).max(1000000000),
  suffix: z.string().trim().max(40),
  prefix: z.string().trim().max(40),
  sort_order: z.coerce.number().int().min(-100000).max(100000),
  is_published: z.boolean(),
});

export const settingsFormSchema = z.object({
  contact_email: z.email(),
  phone: z.string().trim().min(1).max(40),
  whatsapp_number: z.string().trim().min(1).max(40),
  address: z.string().trim().min(1).max(500),
  tagline: z.string().trim().max(300),
  brochure_url: z.union([z.literal(""), z.url()]),
  social_links: z.array(
    z.object({
      label: z.string().trim().min(1).max(40),
      href: z.url().refine((href) => href.startsWith("https://")),
    }),
  ),
  highlighted_countries: z.array(z.string().regex(/^\d{3}$/)).max(250),
});

export function slugifyTitle(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160)
    .replace(/-+$/g, "");
}
