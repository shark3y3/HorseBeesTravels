import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminActionForm } from "@/components/admin/AdminActionForm";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { requireAdmin } from "@/lib/admin/auth";
import { getSiteMediaUrl } from "@/lib/content/media";
import { IMAGE_MANIFEST } from "@/lib/images";
import { deleteContentAction, saveContentAction } from "../../content-actions";

const sections = ["posts", "services", "offices", "stats", "settings"] as const;
type Section = (typeof sections)[number];
const labels: Record<Section, string> = {
  posts: "Post",
  services: "Service",
  offices: "Office",
  stats: "Stat",
  settings: "Site settings",
};

function TextField({
  label,
  name,
  value = "",
  type = "text",
  required = false,
  maxLength,
}: {
  label: string;
  name: string;
  value?: string | number;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  const id = `content-${name}`;
  return (
    <div className="admin-field">
      <label className="admin-label" htmlFor={id}>{label}</label>
      <input
        className="admin-input"
        defaultValue={value}
        id={id}
        maxLength={maxLength}
        name={name}
        required={required}
        type={type}
      />
    </div>
  );
}

function LongField({
  label,
  name,
  value = "",
  help,
  maxLength,
}: {
  label: string;
  name: string;
  value?: string;
  help?: string;
  maxLength?: number;
}) {
  const id = `content-${name}`;
  return (
    <div className="admin-field">
      <label className="admin-label" htmlFor={id}>{label}</label>
      {help && <p className="admin-hint">{help}</p>}
      <textarea className="admin-input admin-textarea" defaultValue={value} id={id} maxLength={maxLength} name={name} required />
    </div>
  );
}

function PublishedField({ checked }: { checked: boolean }) {
  return (
    <label className="admin-check">
      <input defaultChecked={checked} name="is_published" type="checkbox" />
      <span>Published</span>
    </label>
  );
}

async function EditContent({
  section: rawSection,
  id,
}: {
  section: string;
  id: string;
}) {
  if (!sections.includes(rawSection as Section)) notFound();
  const section = rawSection as Section;
  const { supabase } = await requireAdmin();
  const isNew = id === "new";
  let imagePreview: string | null = null;
  let post: {
    id: string;
    title: string;
    slug: string;
    category: string;
    excerpt: string;
    body: string;
    cover_path: string | null;
    is_published: boolean;
  } | null = null;
  let service: {
    id: string;
    title: string;
    slug: string;
    summary: string;
    description: string;
    image_key: string;
    sort_order: number;
    is_published: boolean;
  } | null = null;
  let office: {
    id: string;
    name: string;
    city: string;
    country: string;
    country_code: string;
    address: string;
    email: string;
    phone: string | null;
    sort_order: number;
    is_published: boolean;
  } | null = null;
  let stat: {
    id: string;
    label: string;
    value: number;
    suffix: string;
    prefix: string;
    sort_order: number;
    is_published: boolean;
  } | null = null;
  let settings: {
    contact_email: string;
    phone: string;
    whatsapp_number: string;
    address: string;
    tagline: string | null;
    social_links: import("@/lib/supabase/database.types").Json;
    highlighted_countries: string[];
    brochure_url: string | null;
  } | null = null;

  if (section === "posts" && !isNew) {
    const { data, error } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
    if (error) return <p className="admin-alert" role="alert">Post could not be loaded.</p>;
    post = data;
    if (!post) notFound();
    imagePreview = getSiteMediaUrl(post.cover_path);
  } else if (section === "services" && !isNew) {
    const { data, error } = await supabase.from("services").select("*").eq("id", id).maybeSingle();
    if (error) return <p className="admin-alert" role="alert">Service could not be loaded.</p>;
    service = data;
    if (!service) notFound();
  } else if (section === "offices" && !isNew) {
    const { data, error } = await supabase.from("offices").select("*").eq("id", id).maybeSingle();
    if (error) return <p className="admin-alert" role="alert">Office could not be loaded.</p>;
    office = data;
    if (!office) notFound();
  } else if (section === "stats" && !isNew) {
    const { data, error } = await supabase.from("stats").select("*").eq("id", id).maybeSingle();
    if (error) return <p className="admin-alert" role="alert">Stat could not be loaded.</p>;
    stat = data;
    if (!stat) notFound();
  } else if (section === "settings") {
    if (id !== "edit") notFound();
    const { data, error } = await supabase.from("site_settings").select(
      "contact_email,phone,whatsapp_number,address,tagline,social_links,highlighted_countries,brochure_url",
    ).eq("id", 1).maybeSingle();
    if (error) return <p className="admin-alert" role="alert">Settings could not be loaded.</p>;
    settings = data;
    if (!settings) notFound();
  } else if (!isNew) {
    notFound();
  }

  const socialLinks =
    settings?.social_links && typeof settings.social_links === "object" && !Array.isArray(settings.social_links)
      ? Object.entries(settings.social_links)
          .filter((entry): entry is [string, string] => typeof entry[1] === "string")
          .map(([label, href]) => `${label} | ${href}`)
          .join("\n")
      : "";
  const form = (
    <AdminActionForm action={saveContentAction} className="admin-edit-form" submitLabel={isNew ? `Create ${labels[section].toLowerCase()}` : "Save changes"}>
      <input name="section" type="hidden" value={section} />
      {!isNew && section !== "settings" && <input name="id" type="hidden" value={id} />}

      {section === "posts" && (
        <>
          <TextField label="Title" maxLength={160} name="title" required value={post?.title} />
          <TextField label="URL slug" maxLength={160} name="slug" value={post?.slug} />
          <p className="admin-hint">Leave the slug empty to generate it from the title. Slugs are editable.</p>
          <TextField label="Category" maxLength={80} name="category" required value={post?.category} />
          <LongField label="Excerpt" maxLength={500} name="excerpt" value={post?.excerpt} />
          <LongField label="Article body" help="Plain text only. Separate paragraphs with a blank line." maxLength={30000} name="body" value={post?.body} />
          <div className="admin-field">
            <label className="admin-label" htmlFor="content-cover-image">Cover image</label>
            <p className="admin-hint">JPEG, PNG, WebP, or AVIF; maximum 5 MB. Uploading a replacement removes the old image.</p>
            <ImageUploadField currentPreview={imagePreview} />
          </div>
          <PublishedField checked={post?.is_published ?? false} />
        </>
      )}

      {section === "services" && (
        <>
          <TextField label="Title" maxLength={160} name="title" required value={service?.title} />
          <TextField label="URL slug" maxLength={160} name="slug" value={service?.slug} />
          <TextField label="Summary" maxLength={240} name="summary" required value={service?.summary} />
          <LongField label="Description" maxLength={5000} name="description" value={service?.description} />
          <div className="admin-field">
            <label className="admin-label" htmlFor="content-image-key">Image key</label>
            <select className="admin-input" defaultValue={service?.image_key ?? ""} id="content-image-key" name="image_key" required>
              <option value="" disabled>Select an image</option>
              {Object.keys(IMAGE_MANIFEST).map((key) => <option key={key} value={key}>{key}</option>)}
            </select>
          </div>
          <TextField label="Sort order" name="sort_order" type="number" value={service?.sort_order ?? 0} />
          <PublishedField checked={service?.is_published ?? false} />
        </>
      )}

      {section === "offices" && (
        <>
          <TextField label="Office name" name="name" required value={office?.name} />
          <TextField label="City" name="city" required value={office?.city} />
          <TextField label="Country" name="country" required value={office?.country} />
          <TextField label="Country code" name="country_code" required value={office?.country_code} />
          <p className="admin-hint">Use the ISO 3166-1 numeric three-digit country code used by the globe.</p>
          <TextField label="Address" name="address" required value={office?.address} />
          <TextField label="Email" name="email" required type="email" value={office?.email} />
          <TextField label="Phone" name="phone" type="tel" value={office?.phone ?? ""} />
          <TextField label="Sort order" name="sort_order" type="number" value={office?.sort_order ?? 0} />
          <PublishedField checked={office?.is_published ?? false} />
        </>
      )}

      {section === "stats" && (
        <>
          <TextField label="Label" name="label" required value={stat?.label} />
          <TextField label="Value" name="value" required type="number" value={stat?.value ?? 0} />
          <TextField label="Prefix" name="prefix" value={stat?.prefix} />
          <TextField label="Suffix" name="suffix" value={stat?.suffix} />
          <TextField label="Sort order" name="sort_order" type="number" value={stat?.sort_order ?? 0} />
          <PublishedField checked={stat?.is_published ?? false} />
        </>
      )}

      {section === "settings" && settings && (
        <>
          <TextField label="Contact email" name="contact_email" required type="email" value={settings.contact_email} />
          <TextField label="Phone" name="phone" required type="tel" value={settings.phone} />
          <TextField label="WhatsApp number" name="whatsapp_number" required type="tel" value={settings.whatsapp_number} />
          <TextField label="Address" name="address" required value={settings.address} />
          <TextField label="Tagline" name="tagline" value={settings.tagline ?? ""} />
          <TextField label="Brochure URL" name="brochure_url" type="url" value={settings.brochure_url ?? ""} />
          <LongField label="Social links" help="One per line: label | https://example.com" name="social_links" value={socialLinks} />
          <LongField label="Highlighted country codes" help="ISO 3166-1 numeric codes separated by commas." name="highlighted_countries" value={settings.highlighted_countries.join(", ")} />
        </>
      )}
    </AdminActionForm>
  );

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <Link className="admin-back-link" href={`/admin/${section}`}>← {section === "settings" ? "Content" : sectionTitlesFallback(section)}</Link>
          <p className="admin-eyebrow">{isNew ? "Create" : "Edit"}</p>
          <h1>{isNew ? `New ${labels[section].toLowerCase()}` : labels[section]}</h1>
        </div>
      </header>
      {form}
      {!isNew && section !== "settings" && (
        <section className="admin-card admin-card--danger admin-delete-content">
          <h2>Delete record</h2>
          <p>This action cannot be undone. It will be recorded in the audit log.</p>
          <AdminActionForm action={deleteContentAction} submitLabel={`Delete ${labels[section].toLowerCase()}`}>
            <input name="section" type="hidden" value={section} />
            <input name="id" type="hidden" value={id} />
            <label className="admin-check">
              <input name="confirmDelete" required type="checkbox" value="yes" />
              <span>I confirm permanent deletion.</span>
            </label>
          </AdminActionForm>
        </section>
      )}
    </div>
  );
}

function sectionTitlesFallback(section: Section) {
  return labels[section] === "Site settings" ? "Settings" : `${labels[section]}s`;
}

export default async function AdminContentEditPage({
  params,
}: PageProps<"/admin/[section]/[id]">) {
  const { section, id } = await params;
  return <EditContent section={section} id={id} />;
}
