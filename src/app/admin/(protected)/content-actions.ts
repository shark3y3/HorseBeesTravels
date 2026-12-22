"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { writeAdminAudit } from "@/lib/admin/audit";
import { requireAdmin } from "@/lib/admin/auth";
import type { AdminActionState } from "@/lib/admin/action-state";
import {
  officeFormSchema,
  postFormSchema,
  settingsFormSchema,
  slugifyTitle,
  statFormSchema,
  serviceFormSchema,
} from "@/lib/admin/content-schema";
import { IMAGE_MANIFEST } from "@/lib/images";

const sections = ["posts", "services", "offices", "stats", "settings"] as const;
type Section = (typeof sections)[number];
const idSchema = z.uuid();
const fileTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
} as const;

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function error(message: string): AdminActionState {
  return { status: "error", message };
}

function readSection(formData: FormData): Section | null {
  const value = text(formData, "section");
  return sections.includes(value as Section) ? (value as Section) : null;
}

function readPublished(formData: FormData) {
  return formData.get("is_published") === "on";
}

function readSlug(formData: FormData) {
  const title = text(formData, "title").trim().slice(0, 160);
  return text(formData, "slug").trim() || slugifyTitle(title);
}

async function finishMutation(
  supabase: Awaited<ReturnType<typeof import("@/lib/supabase/server").createClient>>,
  actorId: string,
  section: Section,
  action: "create" | "update" | "delete",
  rowId: string,
  fieldNames: string[],
) {
  const cacheTag = section === "settings" ? "site-settings" : section;
  updateTag(cacheTag);
  revalidatePath(`/admin/${section}`);
  revalidatePath("/admin");
  await writeAdminAudit(supabase, actorId, action, section === "settings" ? "site_settings" : section, rowId, fieldNames.join(","));
}

export async function saveContentAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase, user } = await requireAdmin();
  const section = readSection(formData);
  if (!section) return error("Unsupported content section.");

  const idValue = text(formData, "id");
  const isCreate = section !== "settings" && idValue === "";
  const id = section !== "settings" && !isCreate ? idSchema.safeParse(idValue) : null;
  if (id && !id.success) return error("Invalid content reference.");

  if (section === "posts") {
    const title = text(formData, "title");
    const parsed = postFormSchema.safeParse({
      title,
      slug: readSlug(formData),
      category: text(formData, "category"),
      excerpt: text(formData, "excerpt"),
      body: text(formData, "body"),
      sort_order: 0,
      is_published: readPublished(formData),
    });
    if (!parsed.success) return error(parsed.error.issues[0]?.message ?? "Check the post fields.");

    let existing: { cover_path: string | null; published_at: string; is_published: boolean } | null = null;
    if (!isCreate && id?.success) {
      const { data, error: lookupError } = await supabase
        .from("posts")
        .select("cover_path,published_at,is_published")
        .eq("id", id.data)
        .maybeSingle();
      if (lookupError || !data) return error("The post could not be loaded for editing.");
      existing = data;
    }

    let newCoverPath: string | null = null;
    const upload = formData.get("cover_image");
    if (upload instanceof File && upload.size > 0) {
      const extension = Object.entries(fileTypes).find(([type]) => type === upload.type)?.[1];
      if (!extension) return error("Choose a JPEG, PNG, WebP, or AVIF image.");
      if (upload.size > 5 * 1024 * 1024) return error("Image files must be 5 MB or smaller.");
      newCoverPath = `posts/${randomUUID()}.${extension}`;
      try {
        const { error: uploadError } = await supabase.storage
          .from("site-media")
          .upload(newCoverPath, upload, { contentType: upload.type, upsert: false });
        if (uploadError) return error("The cover image could not be uploaded.");
      } catch {
        return error("The cover image could not be uploaded.");
      }
    }

    const coverPath = newCoverPath ?? existing?.cover_path ?? null;
    const publishedAt = parsed.data.is_published
      ? existing?.is_published
        ? existing.published_at
        : new Date().toISOString()
      : existing?.published_at ?? new Date().toISOString();
    const payload = {
      slug: parsed.data.slug,
      title: parsed.data.title,
      category: parsed.data.category,
      excerpt: parsed.data.excerpt,
      body: parsed.data.body,
      cover_path: coverPath,
      published_at: publishedAt,
      is_published: parsed.data.is_published,
    };
    const result = isCreate
      ? await supabase.from("posts").insert(payload).select("id").single()
      : await supabase.from("posts").update(payload).eq("id", id!.success ? id!.data : "").select("id").maybeSingle();
    if (result.error || !result.data) {
      if (newCoverPath) {
        const { error: cleanupError } = await supabase.storage.from("site-media").remove([newCoverPath]);
        if (cleanupError) return error("The post could not be saved, and its uploaded image needs manual cleanup.");
      }
      return error(result.error?.code === "23505" ? "That slug is already in use." : "The post could not be saved.");
    }

    const action = isCreate ? "create" : "update";
    let auditFailed = false;
    try {
      await finishMutation(
        supabase,
        user.id,
        section,
        action,
        result.data.id,
        ["title", "slug", "category", "excerpt", "body", "cover_path", "published_at", "is_published"],
      );
    } catch {
      auditFailed = true;
    }
    let imageCleanupFailed = false;
    if (newCoverPath && existing?.cover_path) {
      const { error: removeError } = await supabase.storage.from("site-media").remove([existing.cover_path]);
      imageCleanupFailed = Boolean(removeError);
    }
    if (auditFailed && imageCleanupFailed) return error("The post was saved, but its audit entry and previous image cleanup both failed.");
    if (auditFailed) return error("The post was saved but its audit entry could not be recorded.");
    if (imageCleanupFailed) return error("The post was saved, but the previous image could not be removed.");
    return { status: "success", message: isCreate ? "Post created." : "Post saved." };
  }

  if (section === "services") {
    const parsed = serviceFormSchema.safeParse({
      title: text(formData, "title"),
      slug: readSlug(formData),
      summary: text(formData, "summary"),
      description: text(formData, "description"),
      image_key: text(formData, "image_key"),
      sort_order: text(formData, "sort_order"),
      is_published: readPublished(formData),
    });
    if (!parsed.success || !Object.hasOwn(IMAGE_MANIFEST, parsed.data?.image_key ?? "")) {
      return error(parsed.success ? "Choose a valid service image." : parsed.error.issues[0]?.message ?? "Check the service fields.");
    }
    const result = isCreate
      ? await supabase.from("services").insert(parsed.data).select("id").single()
      : await supabase.from("services").update(parsed.data).eq("id", id!.success ? id!.data : "").select("id").maybeSingle();
    if (result.error || !result.data) {
      return error(result.error?.code === "23505" ? "That service slug is already in use." : "The service could not be saved.");
    }
    try {
      await finishMutation(supabase, user.id, section, isCreate ? "create" : "update", result.data.id, Object.keys(parsed.data));
    } catch {
      return error("The service was saved but its audit entry could not be recorded.");
    }
    return { status: "success", message: isCreate ? "Service created." : "Service saved." };
  }

  if (section === "offices") {
    const parsed = officeFormSchema.safeParse({
      name: text(formData, "name"),
      city: text(formData, "city"),
      country: text(formData, "country"),
      country_code: text(formData, "country_code"),
      address: text(formData, "address"),
      email: text(formData, "email"),
      phone: text(formData, "phone"),
      sort_order: text(formData, "sort_order"),
      is_published: readPublished(formData),
    });
    if (!parsed.success) return error(parsed.error.issues[0]?.message ?? "Check the office fields.");
    const payload = { ...parsed.data, phone: parsed.data.phone || null };
    const result = isCreate
      ? await supabase.from("offices").insert(payload).select("id").single()
      : await supabase.from("offices").update(payload).eq("id", id!.success ? id!.data : "").select("id").maybeSingle();
    if (result.error || !result.data) return error("The office could not be saved.");
    try {
      await finishMutation(supabase, user.id, section, isCreate ? "create" : "update", result.data.id, Object.keys(payload));
    } catch {
      return error("The office was saved but its audit entry could not be recorded.");
    }
    return { status: "success", message: isCreate ? "Office created." : "Office saved." };
  }

  if (section === "stats") {
    const parsed = statFormSchema.safeParse({
      label: text(formData, "label"),
      value: text(formData, "value"),
      suffix: text(formData, "suffix"),
      prefix: text(formData, "prefix"),
      sort_order: text(formData, "sort_order"),
      is_published: readPublished(formData),
    });
    if (!parsed.success) return error(parsed.error.issues[0]?.message ?? "Check the stat fields.");
    const result = isCreate
      ? await supabase.from("stats").insert(parsed.data).select("id").single()
      : await supabase.from("stats").update(parsed.data).eq("id", id!.success ? id!.data : "").select("id").maybeSingle();
    if (result.error || !result.data) return error("The stat could not be saved.");
    try {
      await finishMutation(supabase, user.id, section, isCreate ? "create" : "update", result.data.id, Object.keys(parsed.data));
    } catch {
      return error("The stat was saved but its audit entry could not be recorded.");
    }
    return { status: "success", message: isCreate ? "Stat created." : "Stat saved." };
  }

  const links = text(formData, "social_links")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separator = line.indexOf("|");
      return separator < 0
        ? { label: "", href: "" }
        : { label: line.slice(0, separator).trim(), href: line.slice(separator + 1).trim() };
    });
  const parsed = settingsFormSchema.safeParse({
    contact_email: text(formData, "contact_email"),
    phone: text(formData, "phone"),
    whatsapp_number: text(formData, "whatsapp_number"),
    address: text(formData, "address"),
    tagline: text(formData, "tagline"),
    brochure_url: text(formData, "brochure_url"),
    social_links: links,
    highlighted_countries: text(formData, "highlighted_countries")
      .split(/[,\s]+/)
      .filter(Boolean),
  });
  if (!parsed.success) return error(parsed.error.issues[0]?.message ?? "Check the settings fields.");

  const socialLinks = Object.fromEntries(parsed.data.social_links.map(({ label, href }) => [label, href]));
  const result = await supabase
    .from("site_settings")
    .update({
      contact_email: parsed.data.contact_email,
      phone: parsed.data.phone,
      whatsapp_number: parsed.data.whatsapp_number,
      address: parsed.data.address,
      tagline: parsed.data.tagline || null,
      social_links: socialLinks,
      brochure_url: parsed.data.brochure_url || null,
      highlighted_countries: parsed.data.highlighted_countries,
    })
    .eq("id", 1)
    .select("id")
    .maybeSingle();
  if (result.error || !result.data) return error("Site settings could not be saved.");
  try {
    await finishMutation(
      supabase,
      user.id,
      section,
      "update",
      "1",
      ["contact_email", "phone", "whatsapp_number", "address", "tagline", "social_links", "brochure_url", "highlighted_countries"],
    );
  } catch {
    return error("Settings were saved but their audit entry could not be recorded.");
  }
  return { status: "success", message: "Site settings saved." };
}

export async function deleteContentAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase, user } = await requireAdmin();
  const section = readSection(formData);
  const id = idSchema.safeParse(text(formData, "id"));
  if (!section || section === "settings" || !id.success) return error("Invalid content reference.");
  if (formData.get("confirmDelete") !== "yes") return error("Confirm deletion before continuing.");

  let oldCoverPath: string | null = null;
  if (section === "posts") {
    const { data, error: lookupError } = await supabase
      .from("posts")
      .select("cover_path")
      .eq("id", id.data)
      .maybeSingle();
    if (lookupError || !data) return error("The post could not be found.");
    oldCoverPath = data.cover_path;
  }

  const result =
    section === "posts"
      ? await supabase.from("posts").delete().eq("id", id.data).select("id").maybeSingle()
      : section === "services"
        ? await supabase.from("services").delete().eq("id", id.data).select("id").maybeSingle()
        : section === "offices"
          ? await supabase.from("offices").delete().eq("id", id.data).select("id").maybeSingle()
          : await supabase.from("stats").delete().eq("id", id.data).select("id").maybeSingle();
  if (result.error || !result.data) return error("The content could not be deleted.");

  let auditFailed = false;
  try {
    await finishMutation(supabase, user.id, section, "delete", id.data, ["record"]);
  } catch {
    auditFailed = true;
  }
  let imageCleanupFailed = false;
  if (oldCoverPath) {
    const { error: removeError } = await supabase.storage.from("site-media").remove([oldCoverPath]);
    imageCleanupFailed = Boolean(removeError);
  }
  if (auditFailed && imageCleanupFailed) return error("The content was deleted, but its audit entry and cover cleanup both failed.");
  if (auditFailed) return error("The content was deleted but its audit entry could not be recorded.");
  if (imageCleanupFailed) return error("The post was deleted, but its cover image could not be removed.");
  return { status: "success", message: "Content deleted." };
}
