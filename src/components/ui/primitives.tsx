import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary";
const buttonClass = "pda-button squircle type-control pda-transition";
function classes(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}
export function Button({ variant = "primary", type = "button", className, ...props }: ComponentPropsWithoutRef<"button"> & { variant?: ButtonVariant }) {
  return <button {...props} type={type} className={classes(buttonClass, className)} data-variant={variant} data-shape="control" />;
}
export function ActionLink({ variant = "primary", className, ...props }: ComponentPropsWithoutRef<"a"> & { variant?: ButtonVariant }) {
  return <a {...props} className={classes(buttonClass, className)} data-variant={variant} data-shape="control" />;
}
