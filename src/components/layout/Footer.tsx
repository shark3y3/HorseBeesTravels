import Link from "next/link";
import { NAVIGATION_ITEMS, SITE_CONTACT, SITE_NAME } from "@/lib/constants";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SiteSettings } from "@/lib/content";

export function Footer({ settings }: { settings: SiteSettings }) {
  const email = settings.contactEmail || SITE_CONTACT.email;
  const phoneHref = settings.phone.replace(/[^\d+]/g, "");
  const phones = /\d/.test(phoneHref)
    ? [{ label: settings.phone, href: `tel:${phoneHref}` }]
    : SITE_CONTACT.phones;
  const socials = settings.socialLinks.length > 0 ? settings.socialLinks : SITE_CONTACT.socials;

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
          <a className="site-footer__email" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        <div className="site-footer__details">
          <div>
            <h3>Call us</h3>
            {phones.map(({ href, label }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Follow along</h3>
            {socials.map(({ href, label }) => (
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
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {SITE_NAME}</span>
        <span>{SITE_CONTACT.credit}</span>
      </div>
    </footer>
  );
}
