"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { signInAction } from "./actions";
import { initialLoginState } from "@/lib/admin/auth-state";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="button admin-button" disabled={pending} type="submit">
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction] = useActionState(signInAction, initialLoginState);

  return (
    <form action={formAction} className="admin-login__form">
      <input name="next" type="hidden" value={nextPath} />
      <label className="admin-label" htmlFor="admin-email">Email</label>
      <input autoComplete="username" className="admin-input" id="admin-email" name="email" required type="email" />
      <label className="admin-label" htmlFor="admin-password">Password</label>
      <input autoComplete="current-password" className="admin-input" id="admin-password" name="password" required type="password" />
      <div aria-live="polite" className="admin-form-error" role={state.error ? "alert" : undefined}>
        {state.error}
      </div>
      <SubmitButton />
    </form>
  );
}
