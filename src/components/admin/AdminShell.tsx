import Link from "next/link";
import type { ReactNode } from "react";
import { signOutAction } from "@/app/admin/actions";

const navigation = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/offices", label: "Offices" },
  { href: "/admin/stats", label: "Stats" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminShell({ children, email }: { children: ReactNode; email: string }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <Link className="admin-brand" href="/admin">HorseBees <span>ADMIN</span></Link>
        <nav>
          {navigation.map(({ href, label }) => (
            <Link className="admin-nav-link" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar__account">
          <span className="admin-email">{email}</span>
          <form action={signOutAction}>
            <button className="admin-signout" type="submit">Sign out</button>
          </form>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-mobile-header">
          <Link className="admin-brand" href="/admin">HorseBees <span>ADMIN</span></Link>
          <details className="admin-mobile-menu">
            <summary aria-label="Open admin menu">Menu</summary>
            <nav aria-label="Admin navigation">
              {navigation.map(({ href, label }) => (
                <Link href={href} key={href}>{label}</Link>
              ))}
              <form action={signOutAction}>
                <button type="submit">Sign out · {email}</button>
              </form>
            </nav>
          </details>
        </header>
        <main className="admin-content" id="admin-main">
          {children}
        </main>
      </div>
    </div>
  );
}
