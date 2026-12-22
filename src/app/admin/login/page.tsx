import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  await connection();
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next.slice(0, 500) : "/admin";

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <p className="admin-eyebrow">HorseBees · Private workspace</p>
        <h1>Sign in</h1>
        <p>Use the administrator account created for this site.</p>
        <LoginForm nextPath={next} />
      </div>
    </main>
  );
}

export default function AdminLoginPage({
  searchParams,
}: PageProps<"/admin/login">) {
  return (
    <Suspense fallback={<main className="admin-loading" />}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}
