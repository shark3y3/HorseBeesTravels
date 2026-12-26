import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import { DESTINATION_CARDS } from "@/lib/destination-catalogue";
import {
  getDestinationGuide,
  type DestinationGuide,
  type DestinationPhoto,
} from "@/lib/destination-guides";
import styles from "./destination-page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DESTINATION_CARDS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationGuide(slug);
  if (!destination) notFound();

  const title = `${destination.name} Travel Guide | HorseBees Travels`;
  return {
    title,
    description: destination.introduction,
    alternates: { canonical: `/destinations/${destination.slug}` },
    openGraph: {
      title,
      description: destination.introduction,
      images: [{ url: destination.hero.src, alt: destination.hero.alt }],
    },
  };
}

function PhotoCredit({ photo }: { photo: DestinationPhoto }) {
  return (
    <figcaption className={styles.photoCredit}>
      Photo: <a href={photo.sourceUrl} rel="noreferrer" target="_blank">{photo.credit}</a>
      {" · "}
      <a href={photo.licenseUrl} rel="noreferrer" target="_blank">{photo.license}</a>
    </figcaption>
  );
}

function Breadcrumbs({ destination }: { destination: DestinationGuide }) {
  const category = destination.category === "india" ? "India" : "International";
  const categoryAnchor =
    destination.category === "india" ? "packages-india" : "packages-international";

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href={`/services#${categoryAnchor}`}>{category}</Link></li>
        <li aria-current="page">{destination.name}</li>
      </ol>
    </nav>
  );
}

function getEnquiryMessage(destination: DestinationGuide) {
  return `Hello, I would like to enquire about planning a trip to ${destination.name}, ${destination.country}. I am interested in learning about suitable experiences, possible itineraries and current options.`;
}

function DestinationEnquiry({ destination }: { destination: DestinationGuide }) {
  const message = getEnquiryMessage(destination);
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const whatsappHref =
    number.length >= 7 && number.length <= 15
      ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
      : null;
  const formHref =
    `/plan-your-trip?service=holidays&destination=${encodeURIComponent(destination.name)}` +
    `&message=${encodeURIComponent(message)}`;

  return (
    <NavbarThemeSection
      aria-labelledby="destination-enquiry-heading"
      className={styles.enquiry}
      theme="light"
    >
      <div className={styles.container}>
        <p className={styles.enquiryEyebrow}>Start a conversation</p>
        <h2 id="destination-enquiry-heading">Ready to experience {destination.name}?</h2>
        <p>
          Let HorseBees Travels help you plan a journey designed around your interests,
          preferences and travel dates.
        </p>
        {whatsappHref ? (
          <a
            className={styles.enquiryLink}
            href={whatsappHref}
            rel="noopener noreferrer"
            target="_blank"
          >
            Enquire About This Destination <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link className={styles.enquiryLink} href={formHref}>
            Enquire About This Destination <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </NavbarThemeSection>
  );
}

function DestinationContent({ destination }: { destination: DestinationGuide }) {
  return (
    <NavbarThemeSection className={styles.content} theme="dark">
      <div className={styles.container}>
        <section aria-labelledby="destination-about-heading" className={styles.about} id="about">
          <div>
            <p className={styles.eyebrow}>About the destination</p>
            <h2 id="destination-about-heading">A place with its own pace.</h2>
          </div>
          <div className={styles.aboutCopy}>
            {destination.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section
          aria-labelledby="destination-attractions-heading"
          className={styles.section}
          id="attractions"
        >
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Places to discover</p>
            <h2 id="destination-attractions-heading">A few places to begin.</h2>
          </header>
          <div className={styles.attractionGrid}>
            {destination.attractions.map((attraction) => (
              <article className={styles.attraction} key={attraction.name}>
                <figure className={styles.attractionFigure}>
                  <div className={styles.attractionImage}>
                    <Image
                      alt={attraction.image.alt}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                      src={attraction.image.src}
                    />
                  </div>
                  <PhotoCredit photo={attraction.image} />
                </figure>
                <div className={styles.attractionBody}>
                  <p className={styles.attractionLocation}>{attraction.location}</p>
                  <h3>{attraction.name}</h3>
                  <p>{attraction.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="destination-experiences-heading" className={styles.section}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Ways to experience it</p>
            <h2 id="destination-experiences-heading">Make room for what moves you.</h2>
          </header>
          <div className={styles.experienceGrid}>
            {destination.experiences.map((experience, index) => (
              <article className={styles.experience} key={experience.name}>
                <span aria-hidden="true" className={styles.experienceIndex}>
                  0{index + 1}
                </span>
                <h3>{experience.name}</h3>
                <p>{experience.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="destination-itinerary-heading"
          className={styles.section}
          id="suggested-itinerary"
        >
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>A starting point</p>
            <h2 id="destination-itinerary-heading">A suggested way through.</h2>
            <p className={styles.sectionIntro}>
              An illustrative route only, not a confirmed package or guaranteed schedule.
            </p>
          </header>
          <ol className={styles.itinerary}>
            {destination.itinerary.map((stop) => (
              <li className={styles.itineraryStop} key={stop.day}>
                <span className={styles.itineraryDay}>{stop.day}</span>
                <div>
                  <h3>{stop.title}</h3>
                  <p>{stop.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="destination-season-heading" className={styles.section}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>When to go</p>
            <h2 id="destination-season-heading">Every season has a different feel.</h2>
          </header>
          <div className={styles.seasonGrid}>
            {destination.bestTime.map((season) => (
              <article className={styles.season} key={season.season}>
                <h3>{season.season}</h3>
                <p>{season.detail}</p>
              </article>
            ))}
          </div>
          <p className={styles.weatherNote}>
            Weather varies from year to year. Check current forecasts, local advisories and
            attraction access before travel.
          </p>
        </section>

        <section
          aria-labelledby="destination-travel-heading"
          className={styles.travelInfo}
          id="travel-information"
        >
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Before you go</p>
            <h2 id="destination-travel-heading">A few useful details.</h2>
          </header>
          <div className={styles.travelGrid}>
            {destination.travelInfo.map((item) => (
              <article className={styles.travelItem} key={item.topic}>
                <h3>{item.topic}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </NavbarThemeSection>
  );
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationGuide(slug);
  if (!destination) notFound();

  return (
    <div className={styles.page}>
      <NavbarThemeSection
        aria-labelledby="destination-heading"
        className={styles.heroSection}
        theme="light"
      >
        <div className={styles.container}>
          <Breadcrumbs destination={destination} />
          <div className={styles.hero}>
            <Image
              alt={destination.hero.alt}
              className={styles.heroImage}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 96vw"
              src={destination.hero.src}
            />
            <div className={styles.heroShade} />
            <div className={styles.heroCopy}>
              <p className={styles.heroEyebrow}>
                {destination.country} <span aria-hidden="true">·</span>{" "}
                {destination.category === "india" ? "Explore India" : "International escape"}
              </p>
              <h1 id="destination-heading">{destination.name}</h1>
              <p className={styles.heroIntroduction}>{destination.introduction}</p>
              <a className={styles.heroLink} href="#about">
                Explore destination <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <PhotoCredit photo={destination.hero} />
        </div>
      </NavbarThemeSection>

      <DestinationContent destination={destination} />
      <DestinationEnquiry destination={destination} />
    </div>
  );
}
