import { BRAND_NAME } from "@/lib/constants";
import { SiteImage } from "@/components/ui/SiteImage";
import { ABOUT_PHOTO_LAYOUT } from "@/lib/data/about-layout";
import { SplitText } from "@/lib/motion/SplitText";
import { AboutMotion } from "./AboutMotion";
import { NavbarThemeSection } from "./NavbarThemeSection";

const aboutStory = {
  statement:
    "The best journeys start with curiosity and become something truly personal. From the familiar to the faraway, we plan thoughtful holidays that feel entirely your own.",
  highlights: ["curiosity", "personal", "thoughtful", "own"],
  caption: "Considered planning, thoughtful details, and room to travel your way.",
} as const;

export function About() {
  return (
    <NavbarThemeSection
      aria-labelledby="about-label"
      className="about"
      id="about"
      theme="dark"
    >
      <AboutMotion>
        <div className="about__copy" data-about-copy>
          <h2 className="about__label" id="about-label">
            About {BRAND_NAME}
          </h2>
          <p className="about__statement" data-about-statement>
            <SplitText
              className="about__statement-text"
              highlights={aboutStory.highlights}
              text={aboutStory.statement}
            />
          </p>
          <p className="about__caption">{aboutStory.caption}</p>
        </div>
        <div aria-hidden="true" className="about__gallery">
          {ABOUT_PHOTO_LAYOUT.map(({ aspectRatio, name, sizes, slot, width }) => (
            <figure
              className={`about__photo about__photo--${slot}`}
              data-about-frame
              data-about-photo={name}
              key={name}
              style={{ aspectRatio, width }}
            >
              <div className="about__photo-media">
                <SiteImage
                  className="about__photo-image"
                  data-about-image
                  decorative
                  fill
                  loading="lazy"
                  name={name}
                  sizes={sizes}
                />
              </div>
            </figure>
          ))}
        </div>
      </AboutMotion>
    </NavbarThemeSection>
  );
}
