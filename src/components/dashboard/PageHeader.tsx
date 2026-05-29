import { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-6 mb-10">
      <div>
        {eyebrow && <p className="caption-uppercase text-muted-foreground mb-3">{eyebrow}</p>}
        <h1 className="text-display-lg text-ink">{title}</h1>
        {description && (
          <p className="text-[16px] text-body mt-3 max-w-2xl leading-relaxed">{description}</p>
        )}
      </div>
      {actions && <div className="shrink-0 flex items-center gap-2">{actions}</div>}
    </div>
  );
}
