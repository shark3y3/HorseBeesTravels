import { Suspense } from "react";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

async function SupabaseConnectionStatus() {
  if (!hasSupabaseConfig()) {
    return (
      <p className="supabase-check" role="status">
        Supabase not configured. Add the project URL and publishable key to .env.local to verify the
        connection.
      </p>
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase.from("site_settings").select("id").single();

  if (error || !data) {
    console.error("Supabase site_settings check failed:", error?.message ?? "No row returned.");
    return (
      <p className="supabase-check" role="status">
        Supabase connection failed. Check the server logs and confirm that the foundation migration
        has been applied.
      </p>
    );
  }

  // TODO: Remove this temporary connection check after Supabase verification.
  return (
    <p className="supabase-check" role="status">
      Supabase connected
    </p>
  );
}

export default function HomePage() {
  return (
    <div className="page-placeholder-wrap">
      <h1 className="page-placeholder">Home</h1>
      <Suspense
        fallback={
          <p className="supabase-check" role="status">
            Checking Supabase...
          </p>
        }
      >
        <SupabaseConnectionStatus />
      </Suspense>
    </div>
  );
}
