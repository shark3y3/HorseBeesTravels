import "server-only";
import type { createClient } from "@/lib/supabase/server";

type Supabase = Awaited<ReturnType<typeof createClient>>;

export async function writeAdminAudit(
  supabase: Supabase,
  actorId: string,
  action: "create" | "update" | "delete" | "export",
  tableName: string,
  rowId: string,
  fieldSummary: string,
) {
  const { error } = await supabase.from("audit_log").insert({
    actor_id: actorId,
    action,
    table_name: tableName,
    row_id: rowId,
    summary: fieldSummary.slice(0, 500),
  });

  if (error) throw new Error("The change was saved but its audit entry could not be recorded.");
}
