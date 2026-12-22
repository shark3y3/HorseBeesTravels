"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { createLeadsAdminClient } from "@/lib/leads/admin-client";
import { enquirySchema } from "@/lib/leads/schema";
import { getRequestIp, hashClientIp, verifyTurnstile } from "@/lib/leads/spam";
import type {
  EnquiryFieldErrors,
  EnquiryFormValues,
  EnquiryState,
} from "@/lib/leads/enquiry-state";

type FailureStage = "validate" | "honeypot" | "timing" | "turnstile" | "ratelimit" | "insert";

function logStage(stage: string, result: "ok" | "failed", code?: string, message?: string) {
  if (result === "failed") {
    console.error(`[leads] stage=${stage} code=${code ?? "UNKNOWN"} message=${message ?? "The operation failed."}`);
    return;
  }
  console.info(`[leads] stage=${stage} result=ok`);
}

function errorState(
  stage: FailureStage,
  message: string,
  values: EnquiryFormValues,
  fieldErrors: EnquiryFieldErrors = {},
): EnquiryState {
  return {
    status: "error",
    message:
      process.env.NODE_ENV === "development"
        ? `${message} (Stage: ${stage})`
        : message,
    fieldErrors,
    failureStage: stage,
    values,
  };
}

function submittedValues(formData: FormData): EnquiryFormValues {
  const textValue = (name: string, maxLength: number) => {
    const value = formData.get(name);
    return typeof value === "string"
      ? value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLength)
      : "";
  };

  return {
    firstName: textValue("firstName", 80),
    lastName: textValue("lastName", 80),
    email: textValue("email", 254),
    phone: textValue("phone", 30),
    company: textValue("company", 120),
    services: formData
      .getAll("services")
      .filter((value): value is string =>
        typeof value === "string" && ["holidays", "flights", "stays", "groups", "other"].includes(value),
      ),
    destination: textValue("destination", 160),
    travelStart: textValue("travelStart", 10),
    travelEnd: textValue("travelEnd", 10),
    datesFlexible: formData.get("datesFlexible") === "on",
    travellers: textValue("travellers", 3),
    budgetRange: textValue("budgetRange", 40),
    message: textValue("message", 2000),
    consent: formData.get("consent") === "on",
  };
}

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function submitEnquiry(
  _prevState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const submitted = submittedValues(formData);
  const rawServices = formData.getAll("services").filter((value): value is string => typeof value === "string");

  const renderedAt = text(formData, "renderedAt");
  const parsed = enquirySchema.safeParse({
    firstName: text(formData, "firstName"),
    lastName: text(formData, "lastName"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    company: text(formData, "company"),
    services: rawServices,
    destination: text(formData, "destination"),
    travelStart: text(formData, "travelStart"),
    travelEnd: text(formData, "travelEnd"),
    datesFlexible: formData.get("datesFlexible") === "on",
    travellers: text(formData, "travellers") || undefined,
    budgetRange: text(formData, "budgetRange") || undefined,
    message: text(formData, "message"),
    consent: formData.get("consent") === "on",
    honeypot: text(formData, "website"),
    renderedAt,
    turnstileToken: text(formData, "cf-turnstile-response"),
    sourcePage: text(formData, "sourcePage"),
    utmSource: text(formData, "utmSource"),
    utmMedium: text(formData, "utmMedium"),
    utmCampaign: text(formData, "utmCampaign"),
  });

  if (!parsed.success) {
    const fieldErrors: EnquiryFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && field in fieldErrors === false) {
        (fieldErrors as Record<string, string>)[field] = issue.message;
      }
    }
    logStage("validate", "failed", "ZOD_VALIDATION", "Form validation failed.");
    return errorState("validate", "Please check the highlighted fields.", submitted, fieldErrors);
  }
  logStage("validate", "ok");

  const values = parsed.data;
  if (values.honeypot) {
    logStage("honeypot", "failed", "HONEYPOT_FILLED", "Automated submission discarded.");
    return {
      status: "success",
      message: "Thanks. We have received your enquiry.",
      fieldErrors: {},
      values: null,
    };
  }
  logStage("honeypot", "ok");

  const submittedAt = Date.now();
  const renderedTime = Date.parse(text(formData, "renderedAt"));
  const elapsedSinceRender = submittedAt - renderedTime;
  if (!Number.isFinite(renderedTime) || (elapsedSinceRender >= 0 && elapsedSinceRender < 3000)) {
    logStage("timing", "failed", "SUBMITTED_TOO_QUICKLY", "Submission arrived before the minimum elapsed time.");
    return errorState(
      "timing",
      "Please wait a moment, then submit again.",
      submitted,
      { form: "Please wait a moment, then submit again." },
    );
  }
  logStage("timing", "ok");

  let ip: string;
  try {
    ip = await getRequestIp();
  } catch {
    logStage("turnstile", "failed", "REQUEST_IP_UNAVAILABLE", "Could not determine the request IP for verification.");
    return errorState(
      "turnstile",
      "The security check could not be completed.",
      submitted,
      { turnstileToken: "Please complete the security check again." },
    );
  }

  if (!(await verifyTurnstile(text(formData, "cf-turnstile-response"), ip))) {
    logStage("turnstile", "failed", "TURNSTILE_REJECTED", "Turnstile verification failed.");
    return errorState(
      "turnstile",
      "The security check could not be completed.",
      submitted,
      { turnstileToken: "Please complete the security check again." },
    );
  }
  logStage("turnstile", "ok");

  const today = new Date().toISOString().slice(0, 10);
  if (
    (values.travelStart && values.travelStart < today) ||
    (values.travelEnd && values.travelEnd < today)
  ) {
    logStage("validate", "failed", "DATE_IN_PAST", "Travel dates cannot be in the past.");
    return errorState(
      "validate",
      "Please check the travel dates.",
      submitted,
      { travelStart: "Travel dates cannot be in the past." },
    );
  }

  let ipHash: string;
  try {
    ipHash = hashClientIp(ip);
  } catch {
    logStage("ratelimit", "failed", "IP_HASH_UNAVAILABLE", "Could not prepare rate-limit identity.");
    return errorState("ratelimit", "Your enquiry could not be submitted. Please try again.", submitted);
  }

  let supabase: ReturnType<typeof createLeadsAdminClient>;
  try {
    supabase = createLeadsAdminClient();
  } catch {
    logStage("ratelimit", "failed", "LEADS_STORAGE_UNAVAILABLE", "Could not access lead rate-limit data.");
    return errorState("ratelimit", "Your enquiry could not be submitted. Please try again.", submitted);
  }
  const hourAgo = new Date(submittedAt - 60 * 60 * 1000).toISOString();
  const tenMinutesAgo = new Date(submittedAt - 10 * 60 * 1000).toISOString();

  let rateLimitResults;
  try {
    rateLimitResults = await Promise.all([
      supabase
        .from("leads")
        .select("id", { count: "exact", head: true })
        .eq("ip_hash", ipHash)
        .gte("created_at", hourAgo),
      supabase
        .from("leads")
        .select("id")
        .ilike("email", values.email)
        .gte("created_at", tenMinutesAgo)
        .limit(1),
      supabase
        .from("leads")
        .select("id")
        .eq("phone", values.phone)
        .gte("created_at", tenMinutesAgo)
        .limit(1),
    ]);
  } catch {
    logStage("ratelimit", "failed", "RATE_LIMIT_QUERY_FAILED", "Could not complete rate-limit checks.");
    return errorState("ratelimit", "Your enquiry could not be submitted. Please try again.", submitted);
  }

  const failedRateLimitQuery = rateLimitResults.find((result) => result.error);
  if (failedRateLimitQuery?.error) {
    const code =
      "code" in failedRateLimitQuery.error && typeof failedRateLimitQuery.error.code === "string"
        ? failedRateLimitQuery.error.code
        : "RATE_LIMIT_QUERY_FAILED";
    logStage("ratelimit", "failed", code, "Could not complete rate-limit checks.");
    return errorState("ratelimit", "Your enquiry could not be submitted. Please try again.", submitted);
  }
  logStage("ratelimit", "ok");

  const [ipResult, duplicateEmail, duplicatePhone] = rateLimitResults;
  const ipCount = ipResult.count;

  if ((ipCount ?? 0) >= 5) {
    logStage("ratelimit", "failed", "IP_RATE_LIMIT", "Submission limit reached.");
    return errorState(
      "ratelimit",
      "We could not accept this enquiry just now. Please try again later.",
      submitted,
    );
  }
  if ((duplicateEmail.data?.length ?? 0) > 0 || (duplicatePhone.data?.length ?? 0) > 0) {
    logStage("ratelimit", "failed", "RECENT_DUPLICATE", "A recent enquiry matched this submission.");
    return errorState(
      "ratelimit",
      "We could not accept this enquiry just now. Please try again later.",
      submitted,
    );
  }

  let requestHeaders: Headers;
  try {
    requestHeaders = await headers();
  } catch {
    logStage("insert", "failed", "REQUEST_HEADERS_UNAVAILABLE", "Could not read request metadata.");
    return errorState("insert", "Your enquiry could not be submitted. Please try again.", submitted);
  }
  const userAgent = (requestHeaders.get("user-agent") ?? "").slice(0, 500) || null;
  const consentedAt = new Date(submittedAt).toISOString();
  const insert = {
    first_name: values.firstName,
    last_name: values.lastName,
    email: values.email,
    phone: values.phone,
    company: values.company || null,
    services: [...values.services],
    destination: values.destination || null,
    travel_start: values.travelStart || null,
    travel_end: values.travelEnd || null,
    dates_flexible: values.datesFlexible,
    travellers: typeof values.travellers === "number" ? values.travellers : null,
    budget_range: values.budgetRange || null,
    message: values.message || null,
    source_page: values.sourcePage || "/plan-your-trip",
    utm_source: values.utmSource || null,
    utm_medium: values.utmMedium || null,
    utm_campaign: values.utmCampaign || null,
    consent: true,
    consented_at: consentedAt,
    ip_hash: ipHash,
    user_agent: userAgent,
  };

  let data: { id: string } | null = null;
  let insertErrorCode = "";
  try {
    const result = await supabase.from("leads").insert(insert).select("id").single();
    data = result.data;
    if (result.error) {
      insertErrorCode =
        "code" in result.error && typeof result.error.code === "string"
          ? result.error.code
          : "LEAD_INSERT_FAILED";
    }
  } catch {
    insertErrorCode = "LEAD_INSERT_FAILED";
  }

  if (insertErrorCode || !data) {
    logStage("insert", "failed", insertErrorCode || "LEAD_INSERT_FAILED", "Could not save the enquiry.");
    return errorState("insert", "Your enquiry could not be submitted. Please try again.", submitted);
  }
  logStage("insert", "ok");

  const leadName = `${values.firstName} ${values.lastName}`;
  const plainText = [
    "New travel enquiry",
    "",
    `Name: ${leadName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Company: ${values.company || "-"}`,
    `Services: ${values.services.join(", ")}`,
    `Destination: ${values.destination || "-"}`,
    `Travel start: ${values.travelStart || "-"}`,
    `Travel end: ${values.travelEnd || "-"}`,
    `Flexible dates: ${values.datesFlexible ? "Yes" : "No"}`,
    `Travellers: ${typeof values.travellers === "number" ? values.travellers : "-"}`,
    `Budget: ${values.budgetRange || "-"}`,
    `Message: ${values.message || "-"}`,
    `Source page: ${values.sourcePage || "/plan-your-trip"}`,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#241B5E;max-width:640px">
      <h1 style="font-size:24px">New travel enquiry</h1>
      <p><strong>Name:</strong> ${escapeHtml(leadName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(values.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(values.phone)}</p>
      <p><strong>Company:</strong> ${escapeHtml(values.company || "-")}</p>
      <p><strong>Services:</strong> ${escapeHtml(values.services.join(", "))}</p>
      <p><strong>Destination:</strong> ${escapeHtml(values.destination || "-")}</p>
      <p><strong>Travel dates:</strong> ${escapeHtml(values.travelStart || "-")} to ${escapeHtml(values.travelEnd || "-")}</p>
      <p><strong>Flexible dates:</strong> ${values.datesFlexible ? "Yes" : "No"}</p>
      <p><strong>Travellers:</strong> ${typeof values.travellers === "number" ? values.travellers : "-"}</p>
      <p><strong>Budget:</strong> ${escapeHtml(values.budgetRange || "-")}</p>
      <p><strong>Message:</strong><br>${escapeHtml(values.message || "-").replaceAll("\n", "<br>")}</p>
    </div>`;

  after(async () => {
    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.LEADS_NOTIFY_EMAIL;
    if (!resendKey || !notifyEmail) {
      console.error("[leads] Email provider is not configured.");
      return;
    }

    const sendEmail = async (payload: Record<string, unknown>) => {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) console.error("[leads] Email provider returned a failure.");
    };

    await sendEmail({
      from: "HorseBees Enquiries <onboarding@resend.dev>",
      to: [notifyEmail],
      reply_to: values.email,
      subject: `New travel enquiry from ${leadName}`,
      text: plainText,
      html,
    });

    if (process.env.SEND_CUSTOMER_AUTOREPLY === "true") {
      await sendEmail({
        from: "HorseBees <onboarding@resend.dev>",
        to: [values.email],
        subject: "We have received your travel enquiry",
        text: `Hi ${values.firstName},\n\nThanks for your enquiry. Our team will review it and get back to you within one working day.\n\nHorseBees`,
        html: `<p>Hi ${escapeHtml(values.firstName)},</p><p>Thanks for your enquiry. Our team will review it and get back to you within one working day.</p><p>HorseBees</p>`,
      });
    }
  });

  const shortRef = data.id.replaceAll("-", "").slice(0, 8);
  logStage("redirect", "ok");
  redirect(`/thank-you?ref=${encodeURIComponent(shortRef)}`);
}
