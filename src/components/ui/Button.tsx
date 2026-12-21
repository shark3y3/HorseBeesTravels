import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  showArrow?: boolean;
};

export function Button({
  children,
  className = "",
  showArrow = false,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button className={`button ${className}`} type={type} {...props}>
      <span>{children}</span>
      {showArrow && (
        <svg aria-hidden="true" className="button__arrow" fill="none" viewBox="0 0 16 16">
          <path d="M2.5 8h10m-4-4 4 4-4 4" />
        </svg>
      )}
    </button>
  );
}
