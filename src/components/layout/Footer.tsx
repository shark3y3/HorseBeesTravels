import Link from "next/link";
import { NAVIGATION_ITEMS, SITE_NAME } from "@/lib/constants";

const contact = {
  email: "hello@example.com",
  phones: [
    { label: "+1 (555) 010-0100", href: "tel:+15550100100" },
    { label: "+44 20 7946 0958", href: "tel:+442079460958" },
  ],
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__intro">
          <span className="site-footer__eyebrow">Have somewhere in mind?</span>
          <h2>Get in touch</h2>
          <a className="site-footer__email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
        <div className="site-footer__details">
          <div>
            <h3>Call us</h3>
            {contact.phones.map(({ href, label }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Follow along</h3>
            <a href="https://www.instagram.com/" rel="noreferrer" target="_blank">
              Instagram
            </a>
            <a href="https://www.linkedin.com/" rel="noreferrer" target="_blank">
              LinkedIn
            </a>
          </div>
          <nav aria-label="Footer navigation">
            <h3>Discover</h3>
            {NAVIGATION_ITEMS.map(({ href, label }) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {SITE_NAME}</span>
        <span>Thoughtfully designed journeys · Site credit placeholder</span>
      </div>
    </footer>
  );
}
