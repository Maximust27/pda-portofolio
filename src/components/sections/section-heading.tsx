import type { ReactNode } from "react";
import { Stack } from "@/components/layout/primitives";

export function SectionHeading({ id, kicker, title, description, action }: {
  id: string;
  kicker: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="pda-section-heading">
      <Stack gap="tight">
        <p className="type-code text-secondary-text">{kicker}</p>
        <h2 id={id} className="type-display-section">{title}</h2>
        {description && <p className="type-body pda-prose text-secondary-text">{description}</p>}
      </Stack>
      {action && <div className="pda-section-action">{action}</div>}
    </div>
  );
}
