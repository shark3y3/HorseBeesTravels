import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  "aria-label": string;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
};

export function IconButton({
  children,
  className = "",
  ref,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button className={`icon-button ${className}`} ref={ref} type={type} {...props}>
      {children}
    </button>
  );
}
