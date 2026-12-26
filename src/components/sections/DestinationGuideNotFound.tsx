import Link from "next/link";
import { NavbarThemeSection } from "@/components/sections/NavbarThemeSection";
import styles from "@/app/destinations/[slug]/destination-page.module.css";

export function DestinationGuideNotFound() {
  return (
    <NavbarThemeSection
      aria-labelledby="destination-not-found-heading"
      className={styles.notFound}
      theme="dark"
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>Destination guide</p>
        <h1 id="destination-not-found-heading">We couldn&apos;t find that destination.</h1>
        <p>Explore the destination ideas in Services or return to the homepage.</p>
        <Link className={styles.notFoundLink} href="/services">
          Back to Services <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </NavbarThemeSection>
  );
}
