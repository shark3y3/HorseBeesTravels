import { BRAND_NAME } from "@/lib/constants";
import { SiteImage } from "@/components/ui/SiteImage";
import { NavbarThemeSection } from "./NavbarThemeSection";
import { ServicesIntroMotion } from "./ServicesIntroMotion";

export function ServicesIntro() {
  return (
    <NavbarThemeSection
      aria-labelledby="services-intro-heading"
      className="services-intro"
      id="services-intro"
      theme="light"
    >
      <ServicesIntroMotion>
        <div aria-hidden="true" className="services-intro__image">
          <SiteImage
            className="services-intro__photo"
            decorative
            fill
            name="servicesIntro"
            sizes="100vw"
          />
        </div>
        <h2 className="services-intro__sr-only" id="services-intro-heading">
          {BRAND_NAME} Services
        </h2>
        <div aria-hidden="true" className="services-intro__marquee">
          <div className="services-intro__marquee-track">
            {Array.from({ length: 4 }, (_, index) => (
              <span className="services-intro__marquee-phrase" key={index}>
                {BRAND_NAME} Services
              </span>
            ))}
          </div>
        </div>
      </ServicesIntroMotion>
    </NavbarThemeSection>
  );
}
