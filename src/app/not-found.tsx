import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-placeholder-wrap">
      <h1 className="page-placeholder">Page not found</h1>
      <Link href="/">Return home</Link>
    </main>
  );
}
