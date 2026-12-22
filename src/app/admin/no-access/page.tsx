import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { signOutAction } from "../actions";

export const metadata: Metadata = {
  title: "No access",
  robots: { index: false, follow: false },
};

export default async function AdminNoAccessPage() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  if (userError || !user) redirect("/admin/login");

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError) redirect("/admin/login");
  if (isAdmin) redirect("/admin");

  return (
    <main className="admin-login">
      <section className="admin-login__card" aria-labelledby="no-access-heading">
        <p className="admin-eyebrow">Private workspace</p>
        <h1 id="no-access-heading">No admin access</h1>
        <p>This signed-in account is not authorized to use the admin panel.</p>
        <form action={signOutAction}>
          <button className="button admin-button" type="submit">Sign out</button>
        </form>
      </section>
    </main>
  );
}
