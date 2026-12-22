import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminActionForm } from "@/components/admin/AdminActionForm";
import { requireAdmin } from "@/lib/admin/auth";
import { updateLeadAction, deleteLeadAction } from "../actions";

const statuses = ["new", "contacted", "quoted", "won", "lost", "spam"] as const;

export default async function LeadDetailPage({
  params,
}: PageProps<"/admin/leads/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuid.test(id)) notFound();

  const { data: lead, error } = await supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) {
    return <p className="admin-alert" role="alert">Lead details could not be loaded.</p>;
  }
  if (!lead) notFound();

  const phoneDigits = lead.phone.replace(/\D/g, "");
  const telHref = phoneDigits.length >= 7 && phoneDigits.length <= 15 ? `tel:+${phoneDigits}` : null;
  const whatsappHref =
    phoneDigits.length >= 7 && phoneDigits.length <= 15
      ? `https://wa.me/${phoneDigits}?text=${encodeURIComponent("Hello, following up on your travel enquiry.")}`
      : null;
  const fields: [string, string][] = [
    ["Lead ID", lead.id],
    ["Created", new Date(lead.created_at).toLocaleString()],
    ["First name", lead.first_name],
    ["Last name", lead.last_name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company ?? "—"],
    ["Services", lead.services.join(", ")],
    ["Destination", lead.destination ?? "—"],
    ["Travel start", lead.travel_start ?? "—"],
    ["Travel end", lead.travel_end ?? "—"],
    ["Flexible dates", lead.dates_flexible ? "Yes" : "No"],
    ["Travellers", lead.travellers?.toString() ?? "—"],
    ["Budget range", lead.budget_range ?? "—"],
    ["Message", lead.message ?? "—"],
    ["Source page", lead.source_page],
    ["UTM source", lead.utm_source ?? "—"],
    ["UTM medium", lead.utm_medium ?? "—"],
    ["UTM campaign", lead.utm_campaign ?? "—"],
    ["Consent", lead.consent ? `Yes · ${new Date(lead.consented_at).toLocaleString()}` : "No"],
    ["IP hash", lead.ip_hash ?? "—"],
    ["User agent", lead.user_agent ?? "—"],
    ["Internal notes", lead.internal_notes ?? "—"],
  ];

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <Link className="admin-back-link" href="/admin/leads">← Leads</Link>
          <p className="admin-eyebrow">Enquiry details</p>
          <h1>{lead.first_name} {lead.last_name}</h1>
        </div>
        <span className={`admin-status admin-status--${lead.status}`}>{lead.status}</span>
      </header>
      <div className="admin-detail-grid">
        <section className="admin-card">
          <h2>Lead information</h2>
          <dl className="admin-detail-list">
            {fields.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <aside className="admin-detail-aside">
          <section className="admin-card">
            <h2>Quick actions</h2>
            <div className="admin-quick-actions">
              <a href={`mailto:${encodeURIComponent(lead.email)}`}>Email</a>
              {telHref && <a href={telHref}>Call</a>}
              {whatsappHref && <a href={whatsappHref} rel="noreferrer" target="_blank">WhatsApp</a>}
            </div>
          </section>
          <section className="admin-card">
            <h2>Update status</h2>
            <AdminActionForm action={updateLeadAction} submitLabel="Update status">
              <input name="id" type="hidden" value={lead.id} />
              <input name="kind" type="hidden" value="status" />
              <label className="admin-label" htmlFor="lead-status-edit">Status</label>
              <select className="admin-input" defaultValue={lead.status} id="lead-status-edit" name="status">
                {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </AdminActionForm>
          </section>
          <section className="admin-card">
            <h2>Internal notes</h2>
            <AdminActionForm action={updateLeadAction} submitLabel="Save notes">
              <input name="id" type="hidden" value={lead.id} />
              <input name="kind" type="hidden" value="notes" />
              <label className="admin-label" htmlFor="lead-notes">Notes (private)</label>
              <textarea className="admin-input admin-textarea" defaultValue={lead.internal_notes ?? ""} id="lead-notes" maxLength={5000} name="internal_notes" />
            </AdminActionForm>
          </section>
          <section className="admin-card admin-card--danger">
            <h2>Privacy deletion</h2>
            <p>Delete this lead after completing a verified deletion request.</p>
            <AdminActionForm action={deleteLeadAction} submitLabel="Delete lead">
              <input name="id" type="hidden" value={lead.id} />
              <label className="admin-check">
                <input name="confirmDelete" required type="checkbox" value="yes" />
                <span>I confirm this lead should be permanently deleted.</span>
              </label>
            </AdminActionForm>
          </section>
        </aside>
      </div>
    </div>
  );
}
