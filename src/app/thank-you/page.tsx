import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage() {
  const settings = await getSiteSettings();
  const whatsappNumber = settings.whatsappNumber.replace(/\D/g, "");
  const whatsappHref =
    whatsappNumber.length >= 7
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I have submitted a travel enquiry.")}`
      : null;

  return (
    <section className="thank-page" aria-labelledby="thank-heading">
      <p className="thank-page__eyebrow">Enquiry received</p>
      <h1 id="thank-heading">Thank you for starting a journey with us.</h1>
      <p className="thank-page__intro">Your details are with our team. Here is what happens next.</p>
      <ol className="thank-page__timeline">
        <li><strong>We review</strong><span>Your enquiry and travel preferences</span></li>
        <li><strong>We reach out</strong><span>Call or email within one working day</span></li>
        <li><strong>We shape it together</strong><span>A thoughtful itinerary made around you</span></li>
      </ol>
      <div className="thank-page__actions">
        {whatsappHref && <a className="button" href={whatsappHref} rel="noreferrer" target="_blank">Chat on WhatsApp</a>}
        <Link className="thank-page__home" href="/">Back to home</Link>
      </div>
      {/* TODO: Add analytics conversion event after the approved analytics provider is configured. */}
    </section>
  );
}
