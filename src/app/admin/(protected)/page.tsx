import { z } from "zod";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";

const metricSchema = z.object({
  newLeads: z.number(),
  thisWeek: z.number(),
  thisMonth: z.number(),
  won: z.number(),
  leadsPerDay: z.array(z.object({ day: z.string(), count: z.number() })),
  byService: z.array(z.object({ service: z.string(), count: z.number() })),
  byStatus: z.array(z.object({ status: z.string(), count: z.number() })),
  topDestinations: z.array(z.object({ destination: z.string(), count: z.number() })),
  topSources: z.array(z.object({ source: z.string(), count: z.number() })),
});

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <article className="admin-card admin-metric">
      <span>{label}</span>
      <strong>{value.toLocaleString()}</strong>
    </article>
  );
}

function Bars({
  title,
  rows,
  label,
}: {
  title: string;
  rows: { count: number }[];
  label: (index: number) => string;
}) {
  const max = Math.max(1, ...rows.map(({ count }) => count));
  return (
    <section className="admin-card admin-chart" aria-label={title}>
      <h2>{title}</h2>
      {rows.length === 0 ? (
        <p className="admin-muted">No data yet.</p>
      ) : (
        <ul>
          {rows.map(({ count }, index) => (
            <li key={`${label(index)}-${index}`}>
              <span title={label(index)}>{label(index)}</span>
              <div className="admin-bar-track" aria-hidden="true">
                <div className="admin-bar" style={{ width: `${Math.max(2, (count / max) * 100)}%` }} />
              </div>
              <strong>{count}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.rpc("admin_dashboard_summary");
  const parsed = metricSchema.safeParse(data);

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Overview</p>
          <h1>Dashboard</h1>
        </div>
        <Link className="admin-button admin-button--secondary" href="/admin/leads">View leads</Link>
      </header>
      {error || !parsed.success ? (
        <p className="admin-alert" role="alert">
          Dashboard metrics are unavailable. Confirm migration 0005 is applied and retry.
        </p>
      ) : (
        <>
          <div className="admin-metrics">
            <Metric label="New leads" value={parsed.data.newLeads} />
            <Metric label="This week" value={parsed.data.thisWeek} />
            <Metric label="This month" value={parsed.data.thisMonth} />
            <Metric label="Won conversions" value={parsed.data.won} />
          </div>
          <div className="admin-chart-grid">
            <Bars
              title="Leads per day · last 30 days"
              rows={parsed.data.leadsPerDay}
              label={(index) => parsed.data.leadsPerDay[index]?.day ?? ""}
            />
            <Bars
              title="By service"
              rows={parsed.data.byService}
              label={(index) => parsed.data.byService[index]?.service ?? ""}
            />
            <Bars
              title="By status"
              rows={parsed.data.byStatus}
              label={(index) => parsed.data.byStatus[index]?.status ?? ""}
            />
            <Bars
              title="Top destinations"
              rows={parsed.data.topDestinations}
              label={(index) => parsed.data.topDestinations[index]?.destination ?? ""}
            />
            <Bars
              title="Top source pages"
              rows={parsed.data.topSources}
              label={(index) => parsed.data.topSources[index]?.source ?? ""}
            />
          </div>
        </>
      )}
    </div>
  );
}
