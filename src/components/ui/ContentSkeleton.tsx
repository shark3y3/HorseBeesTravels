export type ContentSkeletonVariant =
  | "footer"
  | "global-presence"
  | "article"
  | "news-list"
  | "news"
  | "services"
  | "services-page"
  | "stats";

export function ContentSkeleton({ variant }: { variant: ContentSkeletonVariant }) {
  const theme = variant === "article" || variant === "services-page" ? "dark" : "light";

  return (
    <section
      aria-hidden="true"
      className={`content-skeleton content-skeleton--${variant}`}
      data-navbar-theme={theme}
    />
  );
}
