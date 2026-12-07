import type { ReactNode } from "react";
import { Container, Section, Stack } from "@/components/layout/primitives";

export function PageIntro({ chapter, title, description, children }: { chapter: string; title: string; description: string; children?: ReactNode }) {
  return (
    <Section className="pda-page-intro pda-hero" aria-labelledby="page-title">
      <Container><Stack gap="loose">
        <p className="type-code text-secondary-text">PDA. / {chapter}</p>
        <h1 id="page-title" className="type-display-hero">{title}</h1>
        <p className="type-lead pda-prose">{description}</p>
        {children}
      </Stack></Container>
    </Section>
  );
}
