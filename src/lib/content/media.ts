import "server-only";
import { getSupabaseConfig } from "@/lib/supabase/config";

export function getSiteMediaUrl(path: string | null): string | null {
  if (!path) return null;

  const segments = path.split("/");
  if (
    segments.some(
      (segment) =>
        segment.length === 0 ||
        segment === "." ||
        segment === ".." ||
        segment.includes("\\"),
    )
  ) {
    console.error("[content] Ignoring an invalid site-media storage path.");
    return null;
  }

  const { url } = getSupabaseConfig();
  const origin = new URL(url).origin;
  const encodedPath = segments.map((segment) => encodeURIComponent(segment)).join("/");

  return `${origin}/storage/v1/object/public/site-media/${encodedPath}`;
}
