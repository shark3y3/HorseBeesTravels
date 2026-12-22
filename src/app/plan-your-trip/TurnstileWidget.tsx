"use client";

import { memo, useEffect, useImperativeHandle, useRef, type Ref } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme: "light";
          "response-field": false;
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback": () => void;
        },
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

export type TurnstileWidgetHandle = {
  reset: () => void;
};

type TurnstileWidgetProps = {
  ready: boolean;
  siteKey: string;
  onTokenChange: (token: string) => void;
};

function resetTurnstileWidget(widgetId: string | null) {
  const turnstile = window.turnstile;
  if (!widgetId || !turnstile) return;

  try {
    turnstile.reset(widgetId);
  } catch {
    return;
  }
}

function TurnstileWidgetComponent({
  ready,
  siteKey,
  onTokenChange,
  ref,
}: TurnstileWidgetProps & { ref?: Ref<TurnstileWidgetHandle> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useImperativeHandle(
    ref,
    () => ({
      reset() {
        onTokenChange("");
        resetTurnstileWidget(widgetIdRef.current);
      },
    }),
    [onTokenChange],
  );

  useEffect(() => {
    const container = containerRef.current;
    const turnstile = window.turnstile;
    if (!ready || !siteKey || !container || !turnstile) return;

    let widgetId: string;
    try {
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        theme: "light",
        "response-field": false,
        callback: onTokenChange,
        "expired-callback": () => onTokenChange(""),
        "error-callback": () => onTokenChange(""),
      });
      widgetIdRef.current = widgetId;
    } catch {
      onTokenChange("");
      return;
    }

    return () => {
      if (widgetIdRef.current === widgetId) widgetIdRef.current = null;
      const currentTurnstile = window.turnstile;
      if (!currentTurnstile) return;

      try {
        currentTurnstile.remove(widgetId);
      } catch {
        return;
      }
    };
  }, [onTokenChange, ready, siteKey]);

  return <div aria-label="Security check" className="enquiry-form__turnstile" ref={containerRef} />;
}

export const TurnstileWidget = memo(TurnstileWidgetComponent);
