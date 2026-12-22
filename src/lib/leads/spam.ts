import "server-only";
import { createHash, createHmac } from "node:crypto";
import { headers } from "next/headers";

export function getClientIp(requestHeaders: Headers) {
  const forwarded = requestHeaders.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  if (first) return first;

  const realIp = requestHeaders.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "127.0.0.1";
}

export async function getRequestIp() {
  return getClientIp(await headers());
}

export function hashClientIp(ip: string) {
  const salt = process.env.LEAD_HASH_SALT;
  if (!salt) throw new Error("Lead IP hashing is not configured.");
  return createHmac("sha256", salt).update(ip).digest("hex");
}

export function hashIdentity(value: string) {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

export async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}
