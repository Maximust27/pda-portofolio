import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { ContactForm, type ContactLabels } from "@/components/contact/contact-form";
import { Cluster, Container, EditorialGrid, GridItem, Section, Stack } from "@/components/layout/primitives";
import { ActionLink } from "@/components/ui/primitives";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/routing";

export async function ContactSection({ locale, page = false }: { locale: Locale; page?: boolean }) {
  const [c, n, t] = await Promise.all([
    getTranslations({ locale, namespace: "contactForm" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "artDirection" }),
  ]);
  const labels: ContactLabels = {
    title: c("title"),
    name: c("name"),
    email: c("email"),
    message: c("message"),
    namePlaceholder: c("namePlaceholder"),
    emailPlaceholder: c("emailPlaceholder"),
    messagePlaceholder: c("messagePlaceholder"),
    send: c("send"),
    sending: c("sending"),
    accepted: c("accepted"),
    failed: c("failed"),
    invalid: c("invalid"),
    privacy: c("privacy"),
    providerDetails: c("providerDetails"),
    verification: c("verification"),
    directEmail: c("directEmail")
  };
  const Heading = page ? "h1" : "h2";
  return (
    <Section id="contact" className="pda-art-contact" aria-labelledby="art-contact-title" data-footer-stage>
      <Container>
        <EditorialGrid className="pda-art-contact-grid">
          <GridItem wide={6}>
            <Stack gap="loose">
              <p className="type-code text-secondary-text">{page ? n("contact") : t("contact")}</p>
              <Heading id="art-contact-title" className={page ? "type-display-hero" : "type-display-section"}>{t("contactTitle")}</Heading>
              <p className="type-lead pda-prose text-secondary-text">{c("intro")}</p>
              <Cluster><ActionLink variant="secondary" href={profile.github}>{n("github")}<ArrowUpRight aria-hidden="true" /></ActionLink>{page && <ActionLink variant="secondary" href={profile.linkedin}>LinkedIn<ArrowUpRight aria-hidden="true" /></ActionLink>}</Cluster>
            </Stack>
          </GridItem>
          <GridItem wide={6}><ContactForm labels={labels} /></GridItem>
        </EditorialGrid>
      </Container>
    </Section>
  );
}
