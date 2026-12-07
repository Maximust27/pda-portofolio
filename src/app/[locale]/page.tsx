import { ArtDirectionExperience } from "@/features/portfolio-preview/art-direction-experience";

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  return <ArtDirectionExperience params={params} preview={false} />;
}
