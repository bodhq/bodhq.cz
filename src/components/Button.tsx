import Link from "next/link";
import type { ComponentProps } from "react";

type Appearance = {
  variant?: "primary" | "secondary" | "keycap";
  size?: "default" | "sm" | "lg" | "icon";
};

function appearance({
  variant = "secondary",
  size = "default",
  className = "",
}: Appearance & { className?: string }) {
  return {
    className: `ui-button ${className}`.trim(),
    "data-variant": variant,
    "data-size": size,
  };
}

export function ButtonLink({
  children,
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & Appearance) {
  return (
    <Link draggable={false} {...props} {...appearance({ variant, size, className })}>
      <span className="button-content">{children}</span>
    </Link>
  );
}

export function Button({
  children,
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & Appearance) {
  return (
    <button {...props} type={type} {...appearance({ variant, size, className })}>
      <span className="button-content">{children}</span>
    </button>
  );
}
