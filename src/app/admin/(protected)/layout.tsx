import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

async function AuthenticatedAdmin({ children }: { children: ReactNode }) {
  await connection();
  const { user } = await requireAdmin();
  return <AdminShell email={user.email ?? "Administrator"}>{children}</AdminShell>;
}

export default function AdminProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="admin-loading" role="status">Loading admin…</div>}>
      <AuthenticatedAdmin>{children}</AuthenticatedAdmin>
    </Suspense>
  );
}
