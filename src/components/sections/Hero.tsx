import { BRAND_NAME } from "@/lib/constants";
import { NavbarThemeSection } from "./NavbarThemeSection";
import { HeroMedia } from "./HeroMedia";
import { HeroMotion } from "./HeroMotion";
import { ScrollTriggerRefresh } from "./ScrollTriggerRefresh";

export function Hero() {
  return (
    <NavbarThemeSection aria-labelledby="hero-title" className="hero" theme="light">
      <HeroMedia />
      <div aria-hidden="true" className="hero__scrim" />
      <HeroMotion>
        <div className="hero__content">
          <h1 className="hero__wordmark" data-hero-title id="hero-title">
            <span className="hero__brand">
              {BRAND_NAME}
            </span>
            <span className="hero__travel">
              Travel
            </span>
          </h1>
          <div className="hero__footer">
            <a className="hero__scroll" data-hero-scroll href="#about">
              <span>Scroll</span>
              <svg aria-hidden="true" fill="none" viewBox="0 0 16 24">
                <path d="M8 1v21m-5-5 5 5 5-5" />
              </svg>
            </a>
            <div className="hero__copy" data-hero-copy>
              <p className="hero__eyebrow">India and beyond</p>
              <p className="hero__tagline">Journeys made personal.</p>
              <p className="hero__description">
                Thoughtfully planned holidays close to home and across the world, with trusted
                guidance, premium care, and choices for every budget.
              </p>
            </div>
          </div>
        </div>
      </HeroMotion>
      <ScrollTriggerRefresh />
    </NavbarThemeSection>
  );
}
