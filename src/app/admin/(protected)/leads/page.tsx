import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { ALLOWED_SERVICES } from "@/lib/leads/schema";

const statuses = ["new", "contacted", "quoted", "won", "lost", "spam"] as const;
const pageSize = 25;

function searchText(value: string | string[] | undefined) {
  if (typeof value !== "string") return "";
  return value
    .slice(0, 100)
    .replace(/[^\p{L}\p{N}\s@.+-]/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function validDate(value: string | string[] | undefined) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? "" : value;
}

function exclusiveDateEnd(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString();
}

function Filters({ searchParams }: { searchParams: URLSearchParams }) {
  return (
    <form className="admin-filters" method="get">
      <label className="admin-label" htmlFor="lead-search">Search</label>
      <input
        className="admin-input"
        defaultValue={searchParams.get("q") ?? ""}
        id="lead-search"
        name="q"
        placeholder="Name, email, phone or destination"
        type="search"
      />
      <label className="admin-label" htmlFor="lead-status">Status</label>
      <select className="admin-input" defaultValue={searchParams.get("status") ?? ""} id="lead-status" name="status">
        <option value="">All statuses</option>
        {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
      </select>
      <label className="admin-label" htmlFor="lead-service">Service</label>
      <select className="admin-input" defaultValue={searchParams.get("service") ?? ""} id="lead-service" name="service">
        <option value="">All services</option>
        {ALLOWED_SERVICES.map((service) => <option key={service} value={service}>{service}</option>)}
      </select>
      <label className="admin-label" htmlFor="lead-from">From</label>
      <input className="admin-input" defaultValue={searchParams.get("from") ?? ""} id="lead-from" name="from" type="date" />
      <label className="admin-label" htmlFor="lead-to">To</label>
      <input className="admin-input" defaultValue={searchParams.get("to") ?? ""} id="lead-to" name="to" type="date" />
      <label className="admin-label" htmlFor="lead-order">Order</label>
      <select className="admin-input" defaultValue={searchParams.get("order") === "oldest" ? "oldest" : "newest"} id="lead-order" name="order">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </select>
      <button className="admin-button" type="submit">Apply filters</button>
    </form>
  );
}

async function LeadListing({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { supabase } = await requireAdmin();
  const params = await searchParams;
  const q = searchText(params.q);
  const status = z.enum(statuses).safeParse(params.status);
  const service = z.enum(ALLOWED_SERVICES).safeParse(params.service);
  const from = validDate(params.from);
  const to = validDate(params.to);
  const requestedPage = typeof params.page === "string" && /^\d+$/.test(params.page)
    ? Math.max(1, Math.min(100000, Number(params.page)))
    : 1;
  const order = params.order === "oldest" ? "oldest" : "newest";
  const filterParams = new URLSearchParams();
  if (q) filterParams.set("q", q);
  if (status.success) filterParams.set("status", status.data);
  if (service.success) filterParams.set("service", service.data);
  if (from) filterParams.set("from", from);
  if (to) filterParams.set("to", to);
  if (order === "oldest") filterParams.set("order", order);

  let query = supabase
    .from("leads")
    .select(
      "id,created_at,first_name,last_name,email,phone,services,destination,travel_start,travel_end,travellers,budget_range,status,source_page",
      { count: "exact" },
    );
  if (status.success) query = query.eq("status", status.data);
  if (service.success) query = query.contains("services", [service.data]);
  if (from) query = query.gte("created_at", `${from}T00:00:00.000Z`);
  if (to) query = query.lt("created_at", exclusiveDateEnd(to));
  if (q) {
    const pattern = `%${q}%`;
    query = query.or(
      `first_name.ilike.${pattern},last_name.ilike.${pattern},email.ilike.${pattern},phone.ilike.${pattern},destination.ilike.${pattern}`,
    );
  }

  const ascending = order === "oldest";
  const { data, count, error } = await query
    .order("created_at", { ascending })
    .range((requestedPage - 1) * pageSize, requestedPage * pageSize - 1);

  if (error) {
    return <p className="admin-alert" role="alert">Leads could not be loaded. Confirm migration 0005 is applied.</p>;
  }

  const total = count ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, pageCount);
  if (page !== requestedPage) {
    filterParams.set("page", String(page));
    redirect(`/admin/leads?${filterParams.toString()}`);
  }

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Enquiries</p>
          <h1>Leads</h1>
          <p className="admin-muted">{total.toLocaleString()} result{total === 1 ? "" : "s"}</p>
        </div>
        <Link className="admin-button admin-button--secondary" href={`/admin/leads/export?${filterParams.toString()}`}>Export CSV</Link>
      </header>
      <Filters searchParams={filterParams} />
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Contact</th>
              <th scope="col">Services</th>
              <th scope="col">Destination</th>
              <th scope="col">Received</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((lead) => (
              <tr key={lead.id}>
                <td>
                  <Link href={`/admin/leads/${lead.id}`}>
                    {lead.status === "new" && <span className="admin-new-indicator" aria-label="New lead" />}
                    {lead.first_name} {lead.last_name}
                  </Link>
                </td>
                <td><a href={`mailto:${encodeURIComponent(lead.email)}`}>{lead.email}</a></td>
                <td>{lead.services.join(", ")}</td>
                <td>{lead.destination ?? "—"}</td>
                <td><time dateTime={lead.created_at}>{new Date(lead.created_at).toLocaleDateString()}</time></td>
                <td><span className={`admin-status admin-status--${lead.status}`}>{lead.status}</span></td>
              </tr>
            ))}
            {data?.length === 0 && <tr><td colSpan={6}>No leads match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <nav aria-label="Lead pages" className="admin-pagination">
        {page > 1 && (
          <Link href={`/admin/leads?${new URLSearchParams([...filterParams, ["page", String(page - 1)]]).toString()}`}>
            Previous
          </Link>
        )}
        <span>Page {page} of {pageCount}</span>
        {page < pageCount && (
          <Link href={`/admin/leads?${new URLSearchParams([...filterParams, ["page", String(page + 1)]]).toString()}`}>
            Next
          </Link>
        )}
      </nav>
    </div>
  );
}

export default function LeadsPage(props: PageProps<"/admin/leads">) {
  return (
    <Suspense fallback={<div className="admin-loading" role="status">Loading leads…</div>}>
      <LeadListing searchParams={props.searchParams} />
    </Suspense>
  );
}
