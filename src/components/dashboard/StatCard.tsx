import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  delta,
  trend,
  icon,
  variant = "cream",
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down";
  icon?: ReactNode;
  variant?: "cream" | "dark" | "coral";
}) {
  const styles = {
    cream: "bg-surface-card text-ink",
    dark: "bg-surface-dark text-on-dark",
    coral: "bg-primary text-primary-foreground",
  }[variant];
  return (
    <div className={cn("rounded-lg p-6", styles)}>
      <div className="flex items-center justify-between">
        <span className={cn(
          "caption-uppercase",
          variant === "dark" ? "text-on-dark-soft" : variant === "coral" ? "text-primary-foreground/80" : "text-muted-foreground"
        )}>{label}</span>
        {icon && <span className={cn(variant === "cream" ? "text-muted-foreground" : "opacity-80")}>{icon}</span>}
      </div>
      <div className="text-display-md mt-4 font-display">{value}</div>
      {delta && (
        <div className={cn(
          "text-[13px] mt-2",
          trend === "up" ? "text-success" : trend === "down" ? "text-destructive" : "",
          variant !== "cream" && "opacity-90"
        )}>
          {delta}
        </div>
      )}
    </div>
  );
}
