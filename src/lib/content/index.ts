import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { offices, globeCountries, type Office } from "@/lib/data/offices";
import { news, type NewsPost, type PostDetail } from "@/lib/data/news";
import { services, type Service } from "@/lib/data/services";
import { stats, type Stat } from "@/lib/data/stats";
import { SITE_CONTACT } from "@/lib/constants";
import { IMAGE_MANIFEST, type SiteImageName } from "@/lib/images";
import { createPublicClient } from "@/lib/supabase/public";

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteSettings = {
  whatsappNumber: string;
  contactEmail: string;
  phone: string;
  address: string;
  tagline: string;
  socialLinks: SocialLink[];
  highlightedCountries: string[];
  brochureUrl: string | null;
  updatedAt: string | null;
};

const imageKeySchema = z.custom<SiteImageName>(
  (value) =>
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(IMAGE_MANIFEST, value),
);

const serviceRowSchema = z.object({
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  description: z.string().trim().min(1),
  image_key: imageKeySchema,
  sort_order: z.number().int(),
});

const servicesSchema = z
  .array(serviceRowSchema.omit({ sort_order: true }))
  .transform((rows) => rows.map(({ image_key, ...service }) => ({ ...service, image: image_key })));

const officeRowSchema = z.object({
  name: z.string().trim().min(1),
  city: z.string().trim().min(1),
  country: z.string().trim().min(1),
  country_code: z.string().regex(/^\d{3}$/),
  address: z.string().trim().min(1),
  email: z.email(),
  phone: z.string().nullable(),
  sort_order: z.number().int(),
});

const officesSchema = z
  .array(officeRowSchema.omit({ sort_order: true }))
  .transform((rows) => rows.map(({ country_code, ...office }) => ({ ...office, countryCode: country_code })));

const statRowSchema = z.object({
  label: z.string().trim().min(1),
  value: z.number().finite(),
  suffix: z.string(),
  prefix: z.string(),
  sort_order: z.number().int(),
});

const statsSchema = z.array(statRowSchema.omit({ sort_order: true }));

const socialLinksSchema = z.record(
  z.string().trim().min(1),
  z.string().url().refine((value) => value.startsWith("https://")),
);

const siteSettingsRowSchema = z.object({
  whatsapp_number: z.string().trim().min(1),
  contact_email: z.email(),
  phone: z.string().trim().min(1),
  address: z.string().trim().min(1),
  tagline: z.string().nullable(),
  social_links: socialLinksSchema,
  highlighted_countries: z.array(z.string().regex(/^\d{3}$/)),
  brochure_url: z.string().url().nullable().optional(),
  updated_at: z.string().datetime({ offset: true }),
});

const siteSettingsSchema = siteSettingsRowSchema.transform((settings) => ({
  whatsappNumber: settings.whatsapp_number,
  contactEmail: settings.contact_email,
  phone: settings.phone,
  address: settings.address,
  tagline: settings.tagline?.trim() || "PLACEHOLDER: Journeys made personal.",
  socialLinks: Object.entries(settings.social_links).map(([label, href]) => ({ label, href })),
  highlightedCountries: settings.highlighted_countries,
  brochureUrl: settings.brochure_url ?? null,
  updatedAt: settings.updated_at,
}));

const postSummaryRowSchema = z.object({
  id: z.string().uuid(),
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  category: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  published_at: z.string().datetime({ offset: true }),
});

const postRowSchema = postSummaryRowSchema.extend({
  body: z.string().trim().min(1),
  cover_path: z.string().nullable(),
});

const postSummarySchema = z.array(postSummaryRowSchema).transform((rows) =>
  rows.map(({ published_at, ...post }) => ({
    ...post,
    date: published_at.slice(0, 10),
  })),
);

const postDetailSchema = postRowSchema.transform(({ published_at, cover_path, ...post }) => ({
  ...post,
  date: published_at.slice(0, 10),
  coverPath: cover_path,
}));

async function readPublicData<T>(
  label: string,
  query: () => PromiseLike<{
    data: unknown;
    error: { code?: string; message: string } | null;
  }>,
  schema: z.ZodType<T>,
  fallback: T,
): Promise<T> {
  try {
    const { data, error } = await query();
    if (error) {
      console.error(`[content] ${label} read failed (${error.code ?? "unknown"}): ${error.message}`);
      return fallback;
    }

    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      console.error(`[content] ${label} response was invalid: ${parsed.error.message}`);
      return fallback;
    }

    return parsed.data;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`[content] ${label} read threw; using placeholder data: ${message}`);
    return fallback;
  }
}

function placeholderSiteSettings(): SiteSettings {
  const phone = SITE_CONTACT.phones[0]?.href.replace(/^tel:/, "") ?? "";

  return {
    whatsappNumber: phone,
    contactEmail: SITE_CONTACT.email,
    phone,
    address: "Address to be supplied",
    tagline: "PLACEHOLDER: Journeys made personal.",
    socialLinks: SITE_CONTACT.socials.map(({ href, label }) => ({ href, label })),
    highlightedCountries: globeCountries.map(({ id }) => id),
    brochureUrl: null,
    updatedAt: null,
  };
}

function placeholderPost(slug: string): PostDetail | null {
  const post = news.find((item) => item.slug === slug);
  if (!post) return null;

  return {
    ...post,
    body: `PLACEHOLDER: ${post.excerpt}`,
    coverPath: null,
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-settings");

  return readPublicData(
    "site settings",
    () => createPublicClient().from("site_settings").select(
      "whatsapp_number,contact_email,phone,address,tagline,social_links,highlighted_countries,brochure_url,updated_at",
    ).eq("id", 1).maybeSingle(),
    siteSettingsSchema,
    placeholderSiteSettings(),
  );
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  return readPublicData(
    "services",
    () =>
      createPublicClient()
        .from("services")
        .select("slug,title,summary,description,image_key,sort_order")
        .eq("is_published", true)
        .order("sort_order"),
    servicesSchema,
    [...services],
  );
}

export async function getOffices(): Promise<Office[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("offices");

  return readPublicData(
    "offices",
    () =>
      createPublicClient()
        .from("offices")
        .select("name,city,country,country_code,address,email,phone,sort_order")
        .eq("is_published", true)
        .order("sort_order"),
    officesSchema,
    [...offices],
  );
}

export async function getStats(): Promise<Stat[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("stats");

  return readPublicData(
    "stats",
    () =>
      createPublicClient()
        .from("stats")
        .select("label,value,suffix,prefix,sort_order")
        .eq("is_published", true)
        .order("sort_order"),
    statsSchema,
    [...stats],
  );
}

export async function getPosts(options: { limit?: number; offset?: number } = {}): Promise<NewsPost[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  const limit =
    typeof options.limit === "number" && Number.isInteger(options.limit)
      ? Math.min(50, Math.max(1, options.limit))
      : 10;
  const offset =
    typeof options.offset === "number" && Number.isInteger(options.offset)
      ? Math.max(0, options.offset)
      : 0;

  return readPublicData(
    "posts",
    () =>
      createPublicClient()
        .from("posts")
        .select("id,slug,title,category,excerpt,published_at")
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .range(offset, offset + limit - 1),
    postSummarySchema,
    news.slice(offset, offset + limit).map((post) => ({ ...post })),
  );
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;

  return readPublicData(
    `post ${slug}`,
    () =>
      createPublicClient()
        .from("posts")
        .select("id,slug,title,category,excerpt,body,cover_path,published_at")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle(),
    postDetailSchema.nullable(),
    placeholderPost(slug),
  );
}

export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  return readPublicData(
    "post slugs",
    () =>
      createPublicClient()
        .from("posts")
        .select("slug")
        .eq("is_published", true)
        .order("published_at", { ascending: false }),
    z.array(z.object({ slug: z.string().trim().min(1) })).min(1),
    news.map(({ slug }) => ({ slug })),
  );
}
