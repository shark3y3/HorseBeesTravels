import { writeAdminAudit } from "@/lib/admin/audit";
import { requireAdmin } from "@/lib/admin/auth";
import { connection } from "next/server";

const exportLimit = 2000;
const allowedStatuses = ["new", "contacted", "quoted", "won", "lost", "spam"] as const;
const allowedServices = ["holidays", "flights", "stays", "groups", "other"] as const;
const columns = [
  "id", "created_at", "first_name", "last_name", "email", "phone", "company", "services",
  "destination", "travel_start", "travel_end", "dates_flexible", "travellers", "budget_range",
  "message", "source_page", "utm_source", "utm_medium", "utm_campaign", "consent",
  "consented_at", "ip_hash", "user_agent", "status", "internal_notes",
] as const;

function validDate(value: string | null) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? "" : value;
}

function escapeCell(value: unknown) {
  let text = Array.isArray(value) ? value.join(", ") : String(value ?? "");
  if (/^\s*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""').replace(/\r\n?|\n/g, "\r\n")}"`;
}

export async function GET(request: Request) {
  await connection();
  const params = new URL(request.url).searchParams;
  const search = (params.get("q") ?? "")
    .slice(0, 100)
    .replace(/[^\p{L}\p{N}\s@.+-]/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
  const status = params.get("status");
  const service = params.get("service");
  const from = validDate(params.get("from"));
  const to = validDate(params.get("to"));
  const { supabase, user } = await requireAdmin();

  let query = supabase
    .from("leads")
    .select(
      "id,created_at,first_name,last_name,email,phone,company,services,destination,travel_start,travel_end,dates_flexible,travellers,budget_range,message,source_page,utm_source,utm_medium,utm_campaign,consent,consented_at,ip_hash,user_agent,status,internal_notes",
    );
  if (status && allowedStatuses.includes(status as (typeof allowedStatuses)[number])) {
    query = query.eq("status", status as (typeof allowedStatuses)[number]);
  }
  if (service && allowedServices.includes(service as (typeof allowedServices)[number])) {
    query = query.contains("services", [service as (typeof allowedServices)[number]]);
  }
  if (from) query = query.gte("created_at", `${from}T00:00:00.000Z`);
  if (to) {
    const exclusiveEnd = new Date(`${to}T00:00:00.000Z`);
    exclusiveEnd.setUTCDate(exclusiveEnd.getUTCDate() + 1);
    query = query.lt("created_at", exclusiveEnd.toISOString());
  }
  if (search) {
    const pattern = `%${search}%`;
    query = query.or(
      `first_name.ilike.${pattern},last_name.ilike.${pattern},email.ilike.${pattern},phone.ilike.${pattern},destination.ilike.${pattern}`,
    );
  }

  const { data, error } = await query.order("created_at", { ascending: false }).limit(exportLimit);
  if (error) {
    return new Response("CSV export could not be created.", {
      status: 500,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  try {
    await writeAdminAudit(
      supabase,
      user.id,
      "export",
      "leads",
      "filtered",
      columns.join(","),
    );
  } catch {
    return new Response("CSV export could not be audited.", {
      status: 500,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  const rows = [
    columns.map(escapeCell).join(","),
    ...(data ?? []).map((row) => columns.map((column) => escapeCell(row[column])).join(",")),
  ];
  return new Response(rows.join("\r\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="horsebees-leads.csv"',
      "Cache-Control": "private, no-store",
      "X-Export-Limit": String(exportLimit),
    },
  });
}
