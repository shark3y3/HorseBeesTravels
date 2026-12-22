"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { writeAdminAudit } from "@/lib/admin/audit";
import { requireAdmin } from "@/lib/admin/auth";
import type { AdminActionState } from "@/lib/admin/action-state";

const leadStatus = z.enum(["new", "contacted", "quoted", "won", "lost", "spam"]);
const leadIdSchema = z.uuid();

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function failure(message: string): AdminActionState {
  return { status: "error", message };
}

export async function updateLeadAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase, user } = await requireAdmin();
  const id = leadIdSchema.safeParse(text(formData, "id"));
  const kind = text(formData, "kind");
  if (!id.success) return failure("Invalid lead reference.");

  let auditSummary = "";
  if (kind === "status") {
    const status = leadStatus.safeParse(text(formData, "status"));
    if (!status.success) return failure("Choose a valid lead status.");

    const { data, error } = await supabase
      .from("leads")
      .update({ status: status.data })
      .eq("id", id.data)
      .select("id")
      .maybeSingle();
    if (error || !data) return failure("The lead status could not be updated.");

    auditSummary = "status";
  } else if (kind === "notes") {
    const notes = text(formData, "internal_notes");
    if (notes.length > 5000) return failure("Internal notes must be 5,000 characters or fewer.");

    const { data, error } = await supabase
      .from("leads")
      .update({ internal_notes: notes.trim() || null })
      .eq("id", id.data)
      .select("id")
      .maybeSingle();
    if (error || !data) return failure("Internal notes could not be saved.");

    auditSummary = "internal_notes";
  } else {
    return failure("Unsupported lead operation.");
  }

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  revalidatePath(`/admin/leads/${id.data}`);
  try {
    await writeAdminAudit(supabase, user.id, "update", "leads", id.data, auditSummary);
  } catch {
    return failure("The lead was updated, but its audit entry could not be recorded.");
  }
  return { status: "success", message: "Lead updated." };
}

export async function deleteLeadAction(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase, user } = await requireAdmin();
  const id = leadIdSchema.safeParse(text(formData, "id"));
  if (!id.success) return failure("Invalid lead reference.");
  if (formData.get("confirmDelete") !== "yes") return failure("Confirm deletion before continuing.");

  const { data, error } = await supabase
    .from("leads")
    .delete()
    .eq("id", id.data)
    .select("id")
    .maybeSingle();
  if (error || !data) return failure("The lead could not be deleted.");

  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  try {
    await writeAdminAudit(supabase, user.id, "delete", "leads", id.data, "lead record");
  } catch {
    return failure("The lead was deleted, but its audit entry could not be recorded.");
  }
  redirect("/admin/leads?deleted=1");
}
