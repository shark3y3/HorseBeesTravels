import { BRAND_NAME } from "@/lib/constants";
import { SiteImage } from "@/components/ui/SiteImage";
import { SplitText } from "@/lib/motion/SplitText";
import { AboutMotion } from "./AboutMotion";
import { NavbarThemeSection } from "./NavbarThemeSection";

const aboutStory = {
  statement:
    "The best journeys start with curiosity and become something truly personal. From the familiar to the faraway, we plan thoughtful holidays that feel entirely your own.",
  highlights: ["curiosity", "personal", "thoughtful", "own"],
  caption: "Considered planning, thoughtful details, and room to travel your way.",
} as const;

const aboutImages = [
  { name: "about1", className: "about__photo about__photo--one", speed: "--motion-about-parallax-slow" },
  { name: "about2", className: "about__photo about__photo--two", speed: "--motion-about-parallax-medium" },
  { name: "about3", className: "about__photo about__photo--three", speed: "--motion-about-parallax-fast" },
] as const;

export function About() {
  return (
    <NavbarThemeSection
      aria-labelledby="about-label"
      className="about"
      id="about"
      theme="dark"
    >
      <AboutMotion>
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
        <div aria-hidden="true" className="about__gallery">
          {aboutImages.map(({ className, name, speed }) => (
            <figure className={className} data-about-frame key={name}>
              <SiteImage
                className="about__photo-image"
                data-about-image
                data-parallax-token={speed}
                decorative
                fill
                name={name}
                sizes="(max-width: 700px) 42vw, 24vw"
              />
            </figure>
          ))}
        </div>
      </AboutMotion>
    </NavbarThemeSection>
  );
}
