import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseConfig, hasSupabaseConfig } from "./config";
import type { Database } from "./database.types";

export async function refreshSupabaseSession(request: NextRequest) {
  if (!hasSupabaseConfig()) {
    return NextResponse.next({ request });
  }

  const hasAuthCookie = request.cookies
    .getAll()
    .some(({ name }) => /^sb-.+-auth-token(?:\.\d+)?$/.test(name));
  if (!hasAuthCookie) {
    return NextResponse.next({ request });
  }

  const { publishableKey, url } = getSupabaseConfig();
  let response = NextResponse.next({ request });
  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });

        for (const headerName of ["cache-control", "expires", "pragma"]) {
          const value = headers[headerName];
          if (value) response.headers.set(headerName, value);
        }
      },
    },
  });

  const { error } = await supabase.auth.getClaims();
  if (error) {
    console.error(`[auth] Supabase session refresh failed (${error.code ?? "unknown"}).`);
  }

  return response;
}
