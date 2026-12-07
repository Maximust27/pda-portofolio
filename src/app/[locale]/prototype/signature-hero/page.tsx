import type { Metadata } from "next";
import { ArtDirectionExperience } from "@/features/portfolio-preview/art-direction-experience";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PreviewPage({ params }: { params: Promise<{ locale: string }> }) {
  return <ArtDirectionExperience params={params} variant="signature" />;
}
