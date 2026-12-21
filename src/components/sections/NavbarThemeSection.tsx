import type { ComponentProps } from "react";

export type NavbarTheme = "light" | "dark";

type NavbarThemeSectionProps = Omit<ComponentProps<"section">, "data-navbar-theme"> & {
  theme: NavbarTheme;
};

export function NavbarThemeSection({ theme, ...props }: NavbarThemeSectionProps) {
  return <section {...props} data-navbar-theme={theme} />;
}
