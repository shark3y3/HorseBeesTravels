import Link from "next/link";
import { NAVIGATION_ITEMS, SITE_CONTACT, SITE_NAME } from "@/lib/constants";
import { SiteImage } from "@/components/ui/SiteImage";

export function Footer() {
  return (
    <footer className="site-footer" data-navbar-theme="light">
      <div aria-hidden="true" className="site-footer__background">
        <SiteImage className="site-footer__image" decorative fill name="footerBg" sizes="100vw" />
      </div>
      <div aria-hidden="true" className="site-footer__scrim" />
      <div className="site-footer__main">
        <div className="site-footer__intro">
          <span className="site-footer__eyebrow">Get in touch</span>
          <h2>Let’s start a conversation.</h2>
          <a className="site-footer__email" href={`mailto:${SITE_CONTACT.email}`}>
            {SITE_CONTACT.email}
          </a>
        </div>
        <div className="site-footer__details">
          <div>
            <h3>Call us</h3>
            {SITE_CONTACT.phones.map(({ href, label }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Follow along</h3>
            {SITE_CONTACT.socials.map(({ href, label }) => (
              <a href={href} key={href} rel="noreferrer" target="_blank">
                {label}
              </a>
            ))}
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
        <span>© {new Date().getFullYear()} {SITE_NAME}</span>
        <span>{SITE_CONTACT.credit}</span>
      </div>
    </footer>
  );
}
