import { SiteImage } from "@/components/ui/SiteImage";
import { NavbarThemeSection } from "./NavbarThemeSection";
import { StatsMotion } from "./StatsMotion";

type Stat = {
  value: number;
  suffix: string;
  unit?: string;
  label: string;
};

const stats: readonly Stat[] = [
  { value: 12_000, suffix: "+", label: "Happy travellers" },
  { value: 60, suffix: "+", label: "Destinations" },
  { value: 10, suffix: "+", unit: "years", label: "of experience" },
];

const numberFormatter = new Intl.NumberFormat("en-IN");

export function Stats() {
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
              `${numberFormatter.format(stat.value)}${stat.suffix}`,
              stat.unit,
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
                  <span data-stat-counter data-stat-value={stat.value}>
                    {numberFormatter.format(stat.value)}
                  </span>
                  <span className="stats__suffix">{stat.suffix}</span>
                  {stat.unit ? <span className="stats__unit">{stat.unit}</span> : null}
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
