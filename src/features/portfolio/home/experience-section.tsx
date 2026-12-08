import { getTranslations } from "next-intl/server";
import { Container, EditorialGrid, GridItem, Section, Stack } from "@/components/layout/primitives";
import { careerEntries } from "@/content/career";
import type { Locale } from "@/i18n/routing";

const groups = ["work", "education", "organization", "certification", "competition"] as const;

export async function ExperienceSection({ locale }: { locale: Locale }) {
  const [t, n] = await Promise.all([
    getTranslations({ locale, namespace: "career" }),
    getTranslations({ locale, namespace: "navigation" }),
  ]);
  const formatter = new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", timeZone: "UTC" });
  const month = (value: string) => formatter.format(new Date(`${value}-01T00:00:00Z`));
  return (
    <Section id="experience" className="pda-art-experience" aria-labelledby="experience-title">
      <Container>
        <Stack gap="loose">
          <EditorialGrid className="pda-art-work-heading">
            <GridItem wide={7}><Stack gap="tight">
              <p className="type-code text-secondary-text">{n("experience")}</p>
              <h2 id="experience-title" className="type-display-section">{t("title")}</h2>
            </Stack></GridItem>
            <GridItem wide={5}><Stack gap="tight">
              <p className="type-body text-secondary-text">{t("intro")}</p>
              {process.env.NODE_ENV === "development" && <p className="type-caption text-secondary-text">{t("review")}</p>}
            </Stack></GridItem>
          </EditorialGrid>
          {groups.map(group => {
            const entries = careerEntries.filter(entry => entry.group === group);
            if (!entries.length) return null;
            return <EditorialGrid key={group} className="pda-career-group">
              <GridItem wide={4}><h3 className="type-h3">{t(group)}</h3></GridItem>
              <GridItem wide={8}>
                <ul className="pda-career-list">
                  {entries.map(entry => <li key={entry.id}><Stack gap="tight">
                    <p className="type-code text-secondary-text">{entry.to ? `${month(entry.from)} — ${month(entry.to)}` : group === "work" || group === "education" || group === "organization" ? t("since", { date: month(entry.from) }) : month(entry.from)}</p>
                    <h4 className="type-h3">{entry.role[locale]}</h4>
                    <p className="type-body text-secondary-text">{entry.organization}</p>
                    {entry.description && <p className="type-body pda-prose">{entry.description[locale]}</p>}
                  </Stack></li>)}
                </ul>
              </GridItem>
            </EditorialGrid>;
          })}
        </Stack>
      </Container>
    </Section>
  );
}
