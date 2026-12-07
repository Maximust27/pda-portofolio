import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ShapeName = "square" | "xs" | "sm" | "md" | "lg" | "xl" | "control" | "media" | "dialog" | "round";
type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonProps = ComponentPropsWithoutRef<"button"> & { variant?: ButtonVariant };

function classes(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}

export function Shape({ shape = "md", className, ...props }: ComponentPropsWithoutRef<"div"> & { shape?: ShapeName }) {
  return <div {...props} className={classes("squircle", className)} data-shape={shape} />;
}
export function Button({ variant = "primary", type = "button", className, ...props }: ButtonProps) {
  return <button {...props} type={type} className={classes("pda-button squircle type-control pda-transition", className)} data-variant={variant} data-shape="control" />;
}
export function IconButton({ label, children, ...props }: Omit<ButtonProps, "aria-label"> & { label: string; children: ReactNode }) {
  return <Button {...props} aria-label={label} data-icon-only="true"><span aria-hidden="true">{children}</span></Button>;
}
export function TextLink({ className, ...props }: ComponentPropsWithoutRef<"a">) {
  return <a {...props} className={classes("pda-link", className)} />;
}
export function Divider({ className, ...props }: ComponentPropsWithoutRef<"hr">) {
  return <hr {...props} className={classes("pda-divider", className)} />;
}
export function MediaFrame({ children, caption, shape = "media", className, ...props }: ComponentPropsWithoutRef<"figure"> & { caption?: ReactNode; shape?: ShapeName }) {
  return (
    <figure {...props} className={classes("pda-media-frame", className)}>
      <Shape shape={shape} className="pda-media-inner">{children}</Shape>
      {caption && <figcaption className="pda-media-caption type-caption">{caption}</figcaption>}
    </figure>
  );
}

export function ActionLink({ variant = "primary", className, ...props }: ComponentPropsWithoutRef<"a"> & { variant?: ButtonVariant }) {
  return <a {...props} className={classes("pda-button squircle type-control pda-transition", className)} data-variant={variant} data-shape="control" />;
}
