import { MediaFrame } from "@/components/ui/primitives";

// Intentional typographic layout placeholder. Never present as a screenshot.
export function ProjectMediaSpecimen({ title, label, caption, index }: {
  title: string;
  label: string;
  caption: string;
  index: string;
}) {
  return (
    <MediaFrame caption={caption} shape="lg">
      <div className="pda-project-media-specimen">
        <div className="pda-media-specimen-top type-code"><span>PDA. / WORK</span><span>{index}</span></div>
        <div className="pda-media-specimen-center">
          <p className="wordmark type-display-section">{title}</p>
          <p className="type-small text-secondary-text">{label}</p>
        </div>
        <div className="pda-media-specimen-bottom type-code" aria-hidden="true"><span>+</span><span>16:9</span><span>+</span></div>
      </div>
    </MediaFrame>
  );
}
