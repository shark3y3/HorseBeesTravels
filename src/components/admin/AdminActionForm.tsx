"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import {
  initialAdminActionState,
  type AdminAction,
} from "@/lib/admin/action-state";

function SubmitButton({ children }: { children: ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button className="admin-button" disabled={pending} type="submit">
      {pending ? "Saving…" : children}
    </button>
  );
}

export function AdminSubmitButton({ children }: { children: ReactNode }) {
  return <SubmitButton>{children}</SubmitButton>;
}

export function AdminActionForm({
  action,
  children,
  className,
  submitLabel = "Save changes",
}: {
  action: AdminAction;
  children: ReactNode;
  className?: string;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, initialAdminActionState);
  const dirtyRef = useRef(false);

  useEffect(() => {
    const warnBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!dirtyRef.current) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, []);

  useEffect(() => {
    if (state.status === "success") dirtyRef.current = false;
  }, [state.status]);

  return (
    <form
      action={formAction}
      className={className}
      onChange={() => {
        dirtyRef.current = true;
      }}
    >
      {children}
      <p
        aria-live="polite"
        className={state.status === "error" ? "admin-form-error" : "admin-form-success"}
        role={state.status === "error" ? "alert" : undefined}
      >
        {state.message}
      </p>
      <div className="admin-form-actions">
        <SubmitButton>{submitLabel}</SubmitButton>
      </div>
    </form>
  );
}
