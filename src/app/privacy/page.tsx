import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
};

export default function PrivacyPage() {
  return (
    <article className="privacy-page" aria-labelledby="privacy-heading">
      <p className="privacy-page__notice">PLACEHOLDER: Final legal text must be written or reviewed by the client or a lawyer before launch.</p>
      <h1 id="privacy-heading">Privacy policy</h1>
      <p>When you submit a “Plan your trip” enquiry, we collect the fields you provide, including your name, contact details, travel preferences, notes, and consent timestamp.</p>
      <h2>Why we collect it</h2>
      <p>We use the information to respond to your enquiry, plan the requested travel services, and prevent spam or abusive submissions.</p>
      <h2>Who sees it</h2>
      <p>Enquiry records are private. They are accessible only to authorised administrators and are used for follow-up by the travel team.</p>
      <h2>Retention</h2>
      <p>Enquiries are retained only for the period needed to handle and record the enquiry, follow-up, and legitimate business requirements. A final retention period must be approved before launch.</p>
      <h2>Deletion requests</h2>
      <p>To ask for access, correction, or deletion, contact <a href="mailto:hello@example.com">hello@example.com</a>. Replace this contact before launch.</p>
      <h2>Consent</h2>
      <p>The enquiry form requires your consent before the submission is saved or used for follow-up.</p>
    </article>
  );
}
