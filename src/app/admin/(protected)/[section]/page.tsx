import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";

const sections = ["posts", "services", "offices", "stats", "settings"] as const;
type Section = (typeof sections)[number];

const sectionTitles: Record<Section, string> = {
  posts: "Posts",
  services: "Services",
  offices: "Offices",
  stats: "Stats",
  settings: "Site settings",
};

type ListItem = {
  id: string;
  title: string;
  detail: string;
  published?: boolean;
};

async function listItems(
  supabase: Awaited<ReturnType<typeof import("@/lib/supabase/server").createClient>>,
  section: Section,
): Promise<ListItem[] | null> {
  if (section === "posts") {
    const { data, error } = await supabase.from("posts").select("id,title,slug,is_published").order("published_at", { ascending: false }).limit(200);
    return error ? null : (data ?? []).map((row) => ({ id: row.id, title: row.title, detail: row.slug, published: row.is_published }));
  }
  if (section === "services") {
    const { data, error } = await supabase.from("services").select("id,title,slug,is_published").order("sort_order").limit(200);
    return error ? null : (data ?? []).map((row) => ({ id: row.id, title: row.title, detail: row.slug, published: row.is_published }));
  }
  if (section === "offices") {
    const { data, error } = await supabase.from("offices").select("id,name,city,country,is_published").order("sort_order").limit(200);
    return error ? null : (data ?? []).map((row) => ({ id: row.id, title: row.name, detail: `${row.city}, ${row.country}`, published: row.is_published }));
  }
  if (section === "stats") {
    const { data, error } = await supabase.from("stats").select("id,label,value,suffix,is_published").order("sort_order").limit(200);
    return error ? null : (data ?? []).map((row) => ({ id: row.id, title: row.label, detail: `${row.value}${row.suffix}`, published: row.is_published }));
  }
  const { data, error } = await supabase.from("site_settings").select("id,contact_email,phone").eq("id", 1).maybeSingle();
  return error || !data
    ? null
    : [{ id: "edit", title: "Contact and public settings", detail: `${data.contact_email} · ${data.phone}` }];
}

async function SectionListing({ section: rawSection }: { section: string }) {
  if (!sections.includes(rawSection as Section)) notFound();
  const section = rawSection as Section;
  const { supabase } = await requireAdmin();
  const items = await listItems(supabase, section);

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Content</p>
          <h1>{sectionTitles[section]}</h1>
        </div>
        {section !== "settings" && (
          <Link className="admin-button" href={`/admin/${section}/new`}>Create {section.slice(0, -1)}</Link>
        )}
      </header>
      {items === null ? (
        <p className="admin-alert" role="alert">Content could not be loaded. Confirm migrations 0002 and 0005 are applied.</p>
      ) : (
        <div className="admin-card admin-list">
          {items.map((item) => (
            <div className="admin-list-row" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
              {typeof item.published === "boolean" && (
                <span className={`admin-status ${item.published ? "admin-status--published" : "admin-status--draft"}`}>
                  {item.published ? "Published" : "Draft"}
                </span>
              )}
              <Link className="admin-text-link" href={`/admin/${section}/${item.id}`}>
                {section === "settings" ? "Edit settings" : "Edit"}
              </Link>
            </div>
          ))}
          {items.length === 0 && <p className="admin-muted">No records yet. Create the first one.</p>}
        </div>
      )}
    </div>
  );
}

export default async function AdminSectionPage({
  params,
}: PageProps<"/admin/[section]">) {
  const { section } = await params;
  return <SectionListing section={section} />;
}
