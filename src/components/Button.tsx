import type { ComponentProps } from "react";

type Appearance = {
  variant?: "default" | "secondary";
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
    "data-depth": variant === "default" ? "raised" : "flat",
  };
}

export function ButtonLink({
  children,
  variant,
  size,
  className,
  ...props
}: ComponentProps<"a"> & Appearance) {
  return (
    <a {...props} {...appearance({ variant, size, className })}>
      <span className="button-content">{children}</span>
    </a>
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
    <button
      {...props}
      type={type}
      {...appearance({ variant, size, className })}
    >
      <span className="button-content">{children}</span>
    </button>
  );
}
