import Image from "next/image";
import { MediaFrame } from "@/components/ui/primitives";
import type { LocalMedia } from "./content";

export function ProjectImage({ media }: { media: LocalMedia }) {
  return (
    <MediaFrame caption={media.caption}>
      <Image className="pda-project-image" src={media.src} alt={media.alt} width={media.width} height={media.height} sizes="(max-width: 767px) 100vw, 900px" />
    </MediaFrame>
  );
}
