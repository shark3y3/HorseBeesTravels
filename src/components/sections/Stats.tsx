import { SiteImage } from "@/components/ui/SiteImage";
import type { Stat } from "@/lib/data/stats";
import { NavbarThemeSection } from "./NavbarThemeSection";
import { StatsMotion } from "./StatsMotion";

const numberFormatter = new Intl.NumberFormat("en-IN");

export function Stats({ stats }: { stats: readonly Stat[] }) {
  return (
    <NavbarThemeSection
      aria-labelledby="stats-heading"
      className="stats"
      id="stats"
      theme="light"
    >
      <div aria-hidden="true" className="stats__background">
        <SiteImage className="stats__image" decorative fill name="statsBg" sizes="100vw" />
      </div>
      <div aria-hidden="true" className="stats__scrim" />
      <StatsMotion>
        <header className="stats__header">
          <h2 className="stats__heading" id="stats-heading">
            A wealth of experience and expertise
          </h2>
          <p className="stats__note">Illustrative placeholder figures</p>
        </header>
        <div className="stats__grid">
          <div aria-hidden="true" className="stats__dividers">
            <span className="stats__divider stats__divider--horizontal" data-axis="horizontal" data-stats-line />
            <span className="stats__divider stats__divider--horizontal" data-axis="horizontal" data-stats-line />
            <span className="stats__divider stats__divider--vertical" data-axis="vertical" data-stats-line />
            <span className="stats__divider stats__divider--vertical" data-axis="vertical" data-stats-line />
          </div>
          {stats.map((stat, index) => {
            const accessibleLabel = [
              stat.prefix,
              `${numberFormatter.format(stat.value)}${stat.suffix}`,
              stat.label,
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <article
                aria-label={accessibleLabel}
                className={`stats__cell stats__cell--${index + 1}`}
                key={stat.label}
              >
                <p aria-hidden="true" className="stats__value">
                  {stat.prefix ? <span className="stats__prefix">{stat.prefix}</span> : null}
                  <span data-stat-counter data-stat-value={stat.value}>
                    {numberFormatter.format(stat.value)}
                  </span>
                  <span className="stats__suffix">{stat.suffix}</span>
                </p>
                <p aria-hidden="true" className="stats__label">
                  {stat.label}
                </p>
              </article>
            );
          })}
        </div>
      </StatsMotion>
    </NavbarThemeSection>
  );
}
