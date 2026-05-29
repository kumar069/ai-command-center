import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, BarChart3, Receipt, Store, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Command", icon: LayoutDashboard },
  { to: "/usage", label: "Usage Analytics", icon: BarChart3 },
  { to: "/invoicing", label: "Invoicing & Renewals", icon: Receipt },
  { to: "/marketplace", label: "Tool Marketplace", icon: Store },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="w-64 shrink-0 border-r border-hairline bg-surface-soft min-h-screen sticky top-0 flex flex-col">
      <div className="px-6 py-6 border-b border-hairline">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-primary text-2xl leading-none">✦</span>
          <span className="font-display text-[22px] tracking-tight text-ink">FinOps</span>
        </Link>
        <p className="caption-uppercase text-muted-foreground mt-2">CTO Command Center</p>
      </div>
      <nav className="flex-1 px-3 py-6 space-y-1">
        {items.map((item) => {
          const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-[14px] font-medium transition-colors",
                active
                  ? "bg-surface-cream-strong text-ink"
                  : "text-body hover:bg-surface-card hover:text-ink"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.75} />
              <span>{item.label}</span>
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
            </Link>
          );
        })}
      </nav>
      <div className="m-3 rounded-lg bg-surface-dark text-on-dark p-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="caption-uppercase text-on-dark-soft">Tip</span>
        </div>
        <p className="text-[13px] leading-snug text-on-dark/90">
          Switch to annual billing on Copilot to save <span className="text-primary font-medium">$1,200/yr</span>.
        </p>
      </div>
    </aside>
  );
}
