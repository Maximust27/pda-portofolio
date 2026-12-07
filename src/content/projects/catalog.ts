import type { ProjectRecord } from "./types";
import { flowmerce } from "./entries/flowmerce";
import { sipandu } from "./entries/sipandu";
import { mNatsir } from "./entries/m-natsir";
import { edutalent } from "./entries/edutalent";
import { marketplaceKampus } from "./entries/marketplace-kampus";
import { pdaPortfolio } from "./entries/pda-portfolio";

// Order is the curated home/archive order; records own all localized content.
export type { ProjectCopy, ProjectRecord, PublicationStatus, CandidatePlacement } from "./types";
export const projectCatalog: readonly ProjectRecord[] = [
  flowmerce,
  sipandu,
  mNatsir,
  edutalent,
  marketplaceKampus,
  pdaPortfolio,
];
