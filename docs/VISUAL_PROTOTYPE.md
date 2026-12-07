# PDA. — Phase 03 visual prototype

## Scope
Phase 03 uses the approved five-project curation and Master Blueprint §02–05. The prototype establishes the editorial composition before the full website, not the production homepage. No public case-study route or publication status was changed.

Development routes:
- /{locale}/prototype — header, identity hero, flagship media slot, five-project index, about/contact studies, footer.
- /{locale}/prototype/work/flowmerce — representative case study with actual source-backed draft copy and evidence links.
- /{locale}/design-system remains available. The existing development home links to both specimens.
- All four locales use the same components and tokens; labels, narrative, menu and copy are localized. German and Japanese remain provisional pending human review.
- All prototype routes return notFound outside development and inherit noindex. No approved media, portrait or CV was supplied for this phase. Placeholder media is explicitly labeled; no actual application UI or person is fabricated.
- Nav shows a direct Work link even on compact layouts; About/Contact links and appearance/language preferences are reachable in a native details/summary disclosure. Desktop links point to real prototype anchors. The settings panel uses the reusable Dropdown in inline mode, avoiding clipping inside the scrollable panel. Native disclosure works before hydration; client enhancement dismisses outside, on Escape and on link activation. No animation gates or additional dependencies.
- Shared components: SiteHeader, SiteFooter, MenuDisclosure, ActionLink, SectionHeading, ProjectIndex, ProjectMediaSpecimen. SiteHeader/Footer accept link items rather than assuming unreleased routes.
- The project index includes the five chosen projects, including the flagship (one featured media slot; no duplicate gallery entry). Only Flowmerce has a representative internal case study; the other index entries link to actual repositories until their case studies exist. Project draft access is confined to the development-only feature. Production pages must use the published-only selectors.
- Experience and CV are intentionally absent from prototype navigation because confirmed content/approved CV is pending. The professional GitHub profile is the only contact destination shown. Lab/Insights remain out of scope.
- Visual composition: 7/5 hero split on wide screens, 4/4 on medium, stacked on compact; 4:5 portrait slot and 16:9 project media slot; editorial horizontal rules and limited squircle functional surfaces. The personal name uses the Latin font across locales as an identity-specific typography variant. Film placeholders are a layout study only; GSAP/Motion/WebGL are not included.
- Art direction follows the Blueprint's written reference synthesis; original uploaded reference images/video and approved portrait were not directly inspected in this session. Review the actual rendered design against the original references before committing to the final hero. No pixel-perfect comparison or browser QA is claimed.

## Review
Run lint, typegen, TypeScript and production build, then development server. Visit all four prototype routes and Flowmerce example. Check 320/390/768/1024/1440 widths, zoom 200%, system/light/dark, keyboard skip link, disclosure Escape and outside dismissal, nested appearance choices, same-page locale navigation and contrast. Check the project order, text overflow, scroll behavior, and responsive alignment. Confirm both prototype routes return 404 in production. Check production first paint again; the earlier hard-refresh twitch is still a profiling item. Build and browser checks are pending.

## Next
Approve visual direction and assets, then implement public routes, published project content, full case studies, About/Experience/Contact and motion enhancement in their respective phases. Do not use the placeholder media or draft narrative as public content.

## Phase 03B comparison

Original references were reopened in Phase 03B. A separate interactive composition study is available at /{locale}/prototype/art-direction. See [ART_DIRECTION.md](ART_DIRECTION.md). The earlier structural prototype is not the final art direction.

## 03C owner selection

The owner selected Signature Hero B. The current art-direction preview is `/{locale}/prototype/signature-hero`; the previous `/prototype/art-direction` redirects to it in development. The structural prototype remains a separate engineering specimen, not a competing hero design.
