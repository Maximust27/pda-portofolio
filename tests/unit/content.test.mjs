import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import catalogModule from "../../.quality/content/projects/catalog.js";
import selectors from "../../.quality/content/projects/index.js";
import media from "../../.quality/content/media-validation.js";
import { localeCodes, validateDictionaries } from "../../scripts/quality-helpers.mjs";
import paths from "../../.quality/i18n/paths.js";
import career from "../../.quality/content/career.js";

const { projectCatalog } = catalogModule;
const { validateProjects, selectPublishedProjects, getPublishedProjects, getSelectedProjects, getReviewProjects } = selectors;

test("catalog and one-page selection match approved locales only", () => {
  validateProjects(projectCatalog);
  for (const locale of localeCodes) {
    const expected = projectCatalog.filter(p => p.status === "published" && p.publishedLocales.includes(locale));
    assert.deepEqual(getPublishedProjects(locale), expected);
    assert.deepEqual(getSelectedProjects(locale), expected.filter(p => p.selected));
  }
});

test("navigation follows available sections and stable project anchors", () => {
  assert.deepEqual(paths.sectionIds({ hasWork: true, hasCareer: true }), ["work", "about", "experience", "contact"]);
  assert.deepEqual(paths.sectionIds({ hasWork: false, hasCareer: false }), ["about", "contact"]);
  assert.deepEqual(paths.sectionIds({ hasWork: true, hasCareer: false }), ["work", "about", "contact"]);
  for (const locale of localeCodes) assert.equal(paths.localizedPath(locale), `/${locale}`);
  for (const project of projectCatalog) assert.equal(paths.projectAnchor(project.slug), "#" + paths.projectId(project.slug));
});

test("publication selector excludes drafts, archives and unreviewed locale routes", () => {
  const template = structuredClone(projectCatalog[0]);
  const published = { ...template, slug: "fixture-published", status: "published", publishedLocales: ["en"], publicationApproved: false, contributionConfirmed: false, role: null };
  const draft = { ...template, slug: "fixture-draft", status: "draft", publishedLocales: ["en"] };
  const archived = { ...template, slug: "fixture-archived", status: "archived", publishedLocales: ["en"] };
  const records = [published, draft, archived];
  assert.deepEqual(selectPublishedProjects(records, "en").map(p => p.slug), ["fixture-published"]);
  assert.deepEqual(selectPublishedProjects(records, "ja"), []);
  assert.throws(() => validateProjects([draft]), /draft\/archive exposed/);
  assert.throws(() => validateProjects([published]), /publication approval or contribution/);
});

test("validator accepts a complete approved fixture and rejects incomplete approvals", () => {
  const record = structuredClone(projectCatalog[0]);
  Object.assign(record, {
    status: "published", featured: true, selected: true, evidenceReviewed: true,
    publicationApproved: true, contributionConfirmed: true, role: "Test fixture",
    publishedLocales: ["en"], translationReviewedLocales: ["en"],
    assets: [{ src: "/images/projects/fixture.webp", width: 100, height: 100, publicationApproved: true,
      alt: Object.fromEntries(localeCodes.map(l => [l, "Test fixture"])),
      caption: Object.fromEntries(localeCodes.map(l => [l, "Test fixture"])) }],
  });
  validateProjects([record]);
  assert.throws(() => validateProjects([{ ...record, translationReviewedLocales: [] }]), /unreviewed publication locale/);
  assert.throws(() => validateProjects([{ ...record, assets: [] }]), /missing approved media/);
  assert.throws(() => validateProjects([record, record]), /duplicate slug/);
});

test("review selector cannot run in production", () => {
  const previous = process.env.NODE_ENV;
  try {
    process.env.NODE_ENV = "production";
    assert.throws(() => getReviewProjects(), /development-only/);
    process.env.NODE_ENV = "development";
    assert.deepEqual(getReviewProjects().map(p => p.slug), projectCatalog.filter(p => p.placement === "home").map(p => p.slug));
  } finally {
    if (previous === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = previous;
  }
});

test("all four translation dictionaries have identical nonempty leaf keys", () => {
  assert(validateDictionaries() > 0);
});

test("media path validation rejects traversal, missing files and invalid dimensions", () => {
  const root = mkdtempSync(resolve(tmpdir(), "pda-media-"));
  try {
    mkdirSync(resolve(root, "images/projects"), { recursive: true });
    writeFileSync(resolve(root, "images/projects/fixture.webp"), "path-check-only");
    assert.equal(media.assertLocalMedia("/images/projects/fixture.webp", 10, 10, "/images/projects/", root), realpathSync(resolve(root, "images/projects/fixture.webp")));
    assert.throws(() => media.assertLocalMedia("/images/projects/../fixture.webp", 10, 10, "/images/projects/", root));
    assert.throws(() => media.assertLocalMedia("/images/projects/fixture.webp", 0, 10, "/images/projects/", root));
    assert.throws(() => media.assertLocalMedia("/images/projects/missing.webp", 10, 10, "/images/projects/", root));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("owner-approved launch content is available in every production locale", () => {
  const expected = ["flowmerce", "sipandu", "m-natsir", "edutalent", "marketplace-kampus"];
  for (const locale of localeCodes) {
    assert.deepEqual(getSelectedProjects(locale).map(p => p.slug), expected);
    assert.deepEqual(getPublishedProjects(locale).filter(p => p.featured).map(p => p.slug), ["flowmerce"]);
    assert(career.careerReviewedLocales.includes(locale));
  }
  assert.equal(projectCatalog.find(p => p.slug === "pda-portfolio").status, "draft");
});
