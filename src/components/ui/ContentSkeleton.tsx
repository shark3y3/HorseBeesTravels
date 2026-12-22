export type ContentSkeletonVariant =
  | "footer"
  | "global-presence"
  | "news"
  | "services"
  | "stats";

export function ContentSkeleton({ variant }: { variant: ContentSkeletonVariant }) {
  return (
    <section
      aria-hidden="true"
      className={`content-skeleton content-skeleton--${variant}`}
      data-navbar-theme="light"
    />
  );
}
