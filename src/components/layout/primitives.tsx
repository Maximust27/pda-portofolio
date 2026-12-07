import type { ComponentPropsWithoutRef, CSSProperties } from "react";

type DivProps = ComponentPropsWithoutRef<"div">;
type Gap = "none" | "tight" | "normal" | "loose";
type Span4 = 1 | 2 | 3 | 4;
type Span8 = Span4 | 5 | 6 | 7 | 8;
type Span12 = Span8 | 9 | 10 | 11 | 12;

function classes(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}

export function Container({ width = "contained", className, ...props }: DivProps & { width?: "contained" | "full" }) {
  return <div {...props} className={classes("pda-container", className)} data-width={width} />;
}
export function Section({ density = "normal", className, ...props }: ComponentPropsWithoutRef<"section"> & { density?: "normal" | "compact" }) {
  return <section {...props} className={classes("pda-section", className)} data-density={density} />;
}
export function EditorialGrid({ className, ...props }: DivProps) {
  return <div {...props} className={classes("pda-grid", className)} />;
}
export function GridItem({ compact = 4, medium = 8, wide = 12, className, style, ...props }: DivProps & { compact?: Span4; medium?: Span8; wide?: Span12 }) {
  const spanStyle = { ...style, "--span-compact": compact, "--span-medium": medium, "--span-wide": wide } as CSSProperties;
  return <div {...props} className={classes("pda-grid-item", className)} style={spanStyle} />;
}
export function Stack({ gap = "normal", className, ...props }: DivProps & { gap?: Gap }) {
  return <div {...props} className={classes("pda-stack", className)} data-gap={gap} />;
}
export function Cluster({ gap = "normal", className, ...props }: DivProps & { gap?: Gap }) {
  return <div {...props} className={classes("pda-cluster", className)} data-gap={gap} />;
}
export function Prose({ className, ...props }: DivProps) {
  return <div {...props} className={classes("pda-prose pda-stack", className)} />;
}
