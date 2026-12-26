import { Suspense } from "react";
import { getSiteSettings } from "@/lib/content";
import { EnquiryForm } from "./EnquiryForm";

function PlanYourTripSkeleton() {
  return (
    <div className="plan-page__form-skeleton" aria-label="Loading enquiry form" role="status">
      <div />
      <div />
      <div />
    </div>
  );
}

async function PlanYourTripContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const settings = await getSiteSettings();
  const params = await searchParams;
  const stringParam = (value: string | string[] | undefined) =>
    typeof value === "string" ? value.slice(0, 160) : "";
  const initialMessage =
    typeof params.message === "string" ? params.message.slice(0, 1000) : "";
  const selectedService = (() => {
    const service = stringParam(params.service);
    return ["holidays", "flights", "stays", "groups", "other"].includes(service)
      ? service
      : null;
  })();
  const whatsappNumber = (settings.whatsappNumber ?? "").replace(/\D/g, "");
  const whatsappHref =
    whatsappNumber.length >= 7
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I would like to plan a trip.")}`
      : null;
  const phones = settings.phone
    ? [{ label: settings.phone, href: `tel:${settings.phone.replace(/[^\d+]/g, "")}` }]
    : [];

  return (
    <section className="plan-page" aria-labelledby="plan-heading">
      <div className="plan-page__left">
        <p className="plan-page__eyebrow">Start a conversation</p>
        <h1 id="plan-heading">Plan your trip</h1>
        <p className="plan-page__intro">Tell us what you have in mind. We will shape a thoughtful journey around it.</p>
        <div className="plan-page__contacts">
          <div>
            <span>Email</span>
            <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
          </div>
          {phones.map((phone) => (
            <div key={phone.href}>
              <span>Phone</span>
              <a href={phone.href}>{phone.label}</a>
            </div>
          ))}
          {whatsappHref && (
            <div>
              <span>WhatsApp</span>
              <a href={whatsappHref} rel="noreferrer" target="_blank">Chat with us</a>
            </div>
          )}
          {settings.brochureUrl && (
            <div>
              <span>Brochure</span>
              <a href={settings.brochureUrl} rel="noreferrer" target="_blank">View brochure</a>
            </div>
          )}
        </div>
      </div>
      <div className="plan-page__right">
        <EnquiryForm
          selectedService={selectedService}
          destination={stringParam(params.destination)}
          initialMessage={initialMessage}
          sourcePage="/plan-your-trip"
          utm={{
            source: stringParam(params.utm_source),
            medium: stringParam(params.utm_medium),
            campaign: stringParam(params.utm_campaign),
          }}
        />
      </div>
    </section>
  );
}

export default function PlanYourTripPage(props: PageProps<"/plan-your-trip">) {
  return (
    <Suspense fallback={<PlanYourTripSkeleton />}>
      <PlanYourTripContent searchParams={props.searchParams} />
    </Suspense>
  );
}
