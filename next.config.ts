import type { NextConfig } from "next";

const supabaseStorageRemotePattern = (() => {
  const endpoint = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!endpoint) return undefined;

  const url = new URL(endpoint);
  let protocol: "http" | "https";
  if (url.protocol === "https:") {
    protocol = "https";
  } else if (url.protocol === "http:") {
    protocol = "http";
  } else {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must use HTTP or HTTPS.");
  }

  return {
    protocol,
    hostname: url.hostname,
    ...(url.port ? { port: url.port } : {}),
    pathname: "/storage/v1/object/public/site-media/**",
  };
})();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: supabaseStorageRemotePattern ? [supabaseStorageRemotePattern] : [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
