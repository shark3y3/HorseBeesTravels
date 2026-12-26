import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getDestinationCard } from "@/lib/destination-catalogue";
import { refreshSupabaseSession } from "@/lib/supabase/session-refresh";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const destinationPath = pathname.match(/^\/destinations\/([^/]+)\/?$/);
  const response = await refreshSupabaseSession(request);

  if (
    (request.method === "GET" || request.method === "HEAD") &&
    destinationPath &&
    !getDestinationCard(destinationPath[1])
  ) {
    const notFoundResponse = NextResponse.rewrite(
      new URL("/destination-guide-not-found", request.url),
      {
        status: 404,
      },
    );
    response.cookies.getAll().forEach((cookie) => notFoundResponse.cookies.set(cookie));
    for (const headerName of ["cache-control", "expires", "pragma"]) {
      const value = response.headers.get(headerName);
      if (value) notFoundResponse.headers.set(headerName, value);
    }
    return notFoundResponse;
  }

  const isProtectedAdminPath =
    (pathname === "/admin" || pathname.startsWith("/admin/")) &&
    pathname !== "/admin/login" &&
    pathname !== "/admin/no-access";

  if (!isProtectedAdminPath) return response;

  const hasAuthCookie = request.cookies
    .getAll()
    .some(({ name }) => /^sb-.+-auth-token(?:\.\d+)?$/.test(name));
  if (hasAuthCookie) return response;

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
