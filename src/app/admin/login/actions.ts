"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { LoginState } from "@/lib/admin/auth-state";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function internalAdminPath(value: string) {
  if (!value.startsWith("/admin") || value.startsWith("//") || value.includes("\\")) {
    return "/admin";
  }

  try {
    const url = new URL(value, "https://admin.invalid");
    if (
      url.origin !== "https://admin.invalid" ||
      (url.pathname !== "/admin" && !url.pathname.startsWith("/admin/")) ||
      url.pathname === "/admin/login" ||
      url.pathname === "/admin/no-access"
    ) {
      return "/admin";
    }
    return `${url.pathname}${url.search}`;
  } catch {
    return "/admin";
  }
}

function waitAfterFailure() {
  return new Promise((resolve) => setTimeout(resolve, 600));
}

export async function signInAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = text(formData, "email").trim();
  const password = text(formData, "password");
  const destination = internalAdminPath(text(formData, "next"));

  if (!email || !password || email.length > 254 || password.length > 1024) {
    await waitAfterFailure();
    return { error: "Unable to sign in with those credentials." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    await waitAfterFailure();
    return { error: "Unable to sign in with those credentials." };
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  if (userError || !user) {
    await supabase.auth.signOut();
    await waitAfterFailure();
    return { error: "Unable to sign in with those credentials." };
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError || isAdmin !== true) {
    redirect("/admin/no-access");
  }

  redirect(destination);
}
