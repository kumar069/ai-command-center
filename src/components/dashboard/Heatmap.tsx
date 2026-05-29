import { cn } from "@/lib/utils";
import { isOutlierHour } from "@/lib/mock-data";

export function Heatmap({
  hours,
  label,
  brand,
}: {
  hours: number[];
  label?: string;
  brand?: string;
}) {
  return (
    <div>
      {label && <p className="caption-uppercase text-muted-foreground mb-2">{label}</p>}
      <div className="grid grid-cols-24 gap-[3px]" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}>
        {hours.map((v, i) => {
          const intensity = Math.max(0.06, v);
          const outlier = isOutlierHour(i) && v > 0.4;
          return (
            <div
              key={i}
              className={cn("h-7 rounded-sm relative")}
              style={{
                backgroundColor: outlier
                  ? `color-mix(in oklab, var(--color-destructive) ${Math.round(intensity * 100)}%, var(--color-surface-soft))`
                  : `color-mix(in oklab, ${brand ?? "var(--color-primary)"} ${Math.round(intensity * 90)}%, var(--color-surface-soft))`,
              }}
              title={`${i}:00 — ${(v * 100).toFixed(0)}%`}
            />
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground mt-1.5 font-mono">
        <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
      </div>
    </div>
  );
}
