import Link from "next/link";
import { Container, Section, Stack } from "@/components/layout/primitives";

export default function Home() {
  return (
    <main>
      <Section>
        <Container>
          <Stack gap="loose">
            <p className="wordmark type-h2">PDA.</p>
            <h1 className="type-display-hero">Pradipa D Ahnaf</h1>
            <p className="type-lead">Software Engineer · Web Engineering</p>
            <p className="type-small text-secondary-text">Portfolio under development.</p>
            {process.env.NODE_ENV === "development" && (
              <Link href="/design-system" className="pda-link type-control">Open internal design system preview →</Link>
            )}
          </Stack>
        </Container>
      </Section>
    </main>
  );
}
