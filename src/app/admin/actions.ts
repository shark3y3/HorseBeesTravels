"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signOutAction() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  if (userError) throw new Error("Unable to verify the current account before signing out.");

  if (user) {
    const { error: adminError } = await supabase.rpc("is_admin");
    if (adminError) throw new Error("Unable to verify the current account before signing out.");
  }

  const { error } = await supabase.auth.signOut();
  if (error) throw new Error("Sign out failed. Please try again.");

  redirect("/admin/login");
}
