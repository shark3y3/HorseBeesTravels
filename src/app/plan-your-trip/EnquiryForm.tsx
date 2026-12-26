"use client";

import Script from "next/script";
import { useActionState, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { submitEnquiry } from "./actions";
import {
  initialEnquiryState,
  type EnquiryFormValues,
} from "@/lib/leads/enquiry-state";
import { ALLOWED_SERVICES, BUDGET_RANGES } from "@/lib/leads/schema";
import { TurnstileWidget, type TurnstileWidgetHandle } from "./TurnstileWidget";

type Props = {
  selectedService: string | null;
  destination: string;
  initialMessage: string;
  sourcePage: string;
  utm: { source: string; medium: string; campaign: string };
};

export function EnquiryForm({
  selectedService,
  destination,
  initialMessage,
  sourcePage,
  utm,
}: Props) {
  const [actionState, formAction, pending] = useActionState(submitEnquiry, initialEnquiryState);
  const state = actionState ?? initialEnquiryState;
  const initialValues = useMemo<EnquiryFormValues>(() => ({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    services: selectedService ? [selectedService] : [],
    destination,
    travelStart: "",
    travelEnd: "",
    datesFlexible: false,
    travellers: "",
    budgetRange: "",
    message: initialMessage,
    consent: false,
  }), [selectedService, destination, initialMessage]);
  const values = state.status === "error" && state.values ? state.values : initialValues;
  const [groupOverride, setGroupOverride] = useState<boolean | null>(null);
  const groupsSelected = groupOverride ?? values.services.includes("groups");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const reduceMotion = useReducedMotion();
  const [renderedAt] = useState(() => new Date().toISOString());
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);
  const fieldErrors = useMemo(() => state.fieldErrors ?? {}, [state.fieldErrors]);

  const handleTokenChange = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);
  const handleTurnstileReady = useCallback(() => {
    setTurnstileReady(true);
  }, []);

  useEffect(() => {
    if (state.status === "error") {
      const firstField = Object.keys(fieldErrors)[0];
      if (firstField) {
        const target =
          formRef.current?.querySelector<HTMLElement>(`[name="${CSS.escape(firstField)}"], #${CSS.escape(firstField)}-error`);
        target?.focus();
      }
      turnstileRef.current?.reset();
    }
  }, [state, fieldErrors]);

  const firstError = (name: string) =>
    fieldErrors[name as keyof typeof fieldErrors];

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="afterInteractive"
        onReady={handleTurnstileReady}
      />
      <form
        ref={formRef}
        action={formAction}
        className={`enquiry-form${reduceMotion ? " enquiry-form--reduced" : ""}`}
        noValidate
      >
        <input type="hidden" name="renderedAt" value={renderedAt} />
        <input type="hidden" name="sourcePage" value={sourcePage} />
        <input type="hidden" name="utmSource" value={utm.source} />
        <input type="hidden" name="utmMedium" value={utm.medium} />
        <input type="hidden" name="utmCampaign" value={utm.campaign} />
        <input type="hidden" name="cf-turnstile-response" value={turnstileToken} />
        <div className="enquiry-form__honeypot" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="enquiry-form__grid">
          <div className="field">
            <label className="field__label" htmlFor="firstName">First name <span aria-hidden="true">*</span></label>
            <input className="field__control" id="firstName" name="firstName" defaultValue={values.firstName} autoComplete="given-name" required aria-invalid={Boolean(firstError("firstName"))} aria-describedby={firstError("firstName") ? "firstName-error" : undefined} />
            {firstError("firstName") && <p className="field__error" id="firstName-error">{firstError("firstName")}</p>}
          </div>
          <div className="field">
            <label className="field__label" htmlFor="lastName">Last name <span aria-hidden="true">*</span></label>
            <input className="field__control" id="lastName" name="lastName" defaultValue={values.lastName} autoComplete="family-name" required aria-invalid={Boolean(firstError("lastName"))} aria-describedby={firstError("lastName") ? "lastName-error" : undefined} />
            {firstError("lastName") && <p className="field__error" id="lastName-error">{firstError("lastName")}</p>}
          </div>
          <div className="field">
            <label className="field__label" htmlFor="email">Email <span aria-hidden="true">*</span></label>
            <input className="field__control" id="email" name="email" type="email" defaultValue={values.email} autoComplete="email" required aria-invalid={Boolean(firstError("email"))} aria-describedby={firstError("email") ? "email-error" : undefined} />
            {firstError("email") && <p className="field__error" id="email-error">{firstError("email")}</p>}
          </div>
          <div className="field">
            <label className="field__label" htmlFor="phone">Phone <span aria-hidden="true">*</span></label>
            <input className="field__control" id="phone" name="phone" type="tel" defaultValue={values.phone} autoComplete="tel" required aria-invalid={Boolean(firstError("phone"))} aria-describedby={firstError("phone") ? "phone-error" : undefined} />
            {firstError("phone") && <p className="field__error" id="phone-error">{firstError("phone")}</p>}
          </div>
        </div>

        <fieldset className="enquiry-form__services">
          <legend>Services requested <span aria-hidden="true">*</span></legend>
          <div className="enquiry-form__service-grid">
            {ALLOWED_SERVICES.map((service) => (
              <label className="checkbox" key={service}>
                <input
                  type="checkbox"
                  name="services"
                  value={service}
                  defaultChecked={values.services.includes(service)}
                  onChange={(event) => {
                    const checked = event.currentTarget.checked;
                    if (service === "groups") setGroupOverride(checked);
                  }}
                />
                <span>{service === "groups" ? "Groups & corporate" : service[0].toUpperCase() + service.slice(1)}</span>
              </label>
            ))}
          </div>
          {firstError("services") && <p className="field__error" id="services-error">{firstError("services")}</p>}
        </fieldset>

        {groupsSelected && (
          <div className="field">
            <label className="field__label" htmlFor="company">Company</label>
            <input className="field__control" id="company" name="company" defaultValue={values.company} autoComplete="organization" />
          </div>
        )}

        <div className="enquiry-form__grid">
          <div className="field">
            <label className="field__label" htmlFor="destination">Destination</label>
            <input className="field__control" id="destination" name="destination" defaultValue={values.destination} autoComplete="off" />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="budgetRange">Budget range</label>
            <select className="field__control" id="budgetRange" name="budgetRange" defaultValue={values.budgetRange}>
              <option value="">Select a range</option>
              {BUDGET_RANGES.map((range) => <option key={range} value={range}>{range}</option>)}
            </select>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="travelStart">Start date</label>
            <input className="field__control" id="travelStart" name="travelStart" type="date" defaultValue={values.travelStart} aria-invalid={Boolean(firstError("travelStart"))} aria-describedby={firstError("travelStart") ? "travelStart-error" : undefined} />
            {firstError("travelStart") && <p className="field__error" id="travelStart-error">{firstError("travelStart")}</p>}
          </div>
          <div className="field">
            <label className="field__label" htmlFor="travelEnd">End date</label>
            <input className="field__control" id="travelEnd" name="travelEnd" type="date" defaultValue={values.travelEnd} aria-invalid={Boolean(firstError("travelEnd"))} aria-describedby={firstError("travelEnd") ? "travelEnd-error" : undefined} />
            {firstError("travelEnd") && <p className="field__error" id="travelEnd-error">{firstError("travelEnd")}</p>}
          </div>
        </div>

        <div className="enquiry-form__grid enquiry-form__grid--bottom">
          <label className="checkbox">
            <input type="checkbox" name="datesFlexible" defaultChecked={values.datesFlexible} />
            <span>My dates are flexible</span>
          </label>
          <div className="field">
            <label className="field__label" htmlFor="travellers">Travellers</label>
            <input className="field__control" id="travellers" name="travellers" type="number" min="1" max="500" defaultValue={values.travellers} inputMode="numeric" />
            {firstError("travellers") && <p className="field__error" id="travellers-error">{firstError("travellers")}</p>}
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="message">Notes</label>
          <textarea className="field__control field__control--textarea" id="message" name="message" defaultValue={values.message} maxLength={2000} aria-invalid={Boolean(firstError("message"))} aria-describedby={firstError("message") ? "message-error" : undefined} />
          {firstError("message") && <p className="field__error" id="message-error">{firstError("message")}</p>}
        </div>

        <label className="checkbox enquiry-form__consent">
          <input type="checkbox" name="consent" defaultChecked={values.consent} required aria-invalid={Boolean(firstError("consent"))} aria-describedby={firstError("consent") ? "consent-error" : undefined} />
          <span>I agree to my details being used to respond to this enquiry. <a href="/privacy">Privacy policy</a></span>
        </label>
        {firstError("consent") && <p className="field__error" id="consent-error">{firstError("consent")}</p>}

        {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? (
          <TurnstileWidget
            ref={turnstileRef}
            ready={turnstileReady}
            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
            onTokenChange={handleTokenChange}
          />
        ) : (
          <p className="field__error">The security check is not configured.</p>
        )}
        {firstError("turnstileToken") && <p className="field__error">{firstError("turnstileToken")}</p>}

        <div aria-live="polite" className="enquiry-form__status">
          {state.message}
        </div>
        <button className="button enquiry-form__submit" type="submit" disabled={pending}>
          <span>{pending ? "Sending…" : "Send enquiry"}</span>
          <svg aria-hidden="true" className="button__arrow" fill="none" viewBox="0 0 16 16">
            <path d="M2.5 8h10m-4-4 4 4-4 4" />
          </svg>
        </button>
      </form>
    </>
  );
}
