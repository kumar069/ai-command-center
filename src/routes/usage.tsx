import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { AlertTriangle, TrendingDown, Home, Building2, Flame } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Heatmap } from "@/components/dashboard/Heatmap";
import { tools, users, isOutlierHour, type Department } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/usage")({
  component: UsagePage,
  head: () => ({
    meta: [
      { title: "Usage Analytics — AI FinOps" },
      { name: "description", content: "Departmental deep-dive into AI tool consumption." },
    ],
  }),
});

const departments: Department[] = ["Engineering", "Design", "Marketing", "Ops"];

function UsagePage() {
  const [dept, setDept] = useState<Department>("Engineering");
  const deptTools = tools.filter((t) => t.departments.includes(dept));
  const deptUsers = users.filter((u) => u.department === dept);

  return (
    <div className="px-12 py-12 max-w-[1400px] mx-auto">
      <PageHeader
        eyebrow="Usage Analytics"
        title="A literary dive into team consumption."
        description="Each department burns AI differently. Switch lenses to see who's spending, when, and on what."
      />

      {/* Department switcher */}
      <div className="inline-flex p-1 bg-surface-card rounded-md mb-10">
        {departments.map((d) => (
          <button
            key={d}
            onClick={() => setDept(d)}
            className={cn(
              "px-5 py-2 rounded-sm text-[14px] font-medium transition-colors",
              dept === d ? "bg-canvas text-ink shadow-sm" : "text-body hover:text-ink"
            )}
          >
            {d}
          </button>
        ))}
      </div>

      {/* In-depth tool cards */}
      <div className="grid grid-cols-2 gap-6 mb-10">
        {deptTools.map((t) => {
          const daysLeft = t.creditsTotal > 0 ? Math.round(t.creditsRemaining / t.avgDailySpend) : null;
          const pct = t.creditsTotal > 0 ? (t.creditsRemaining / t.creditsTotal) * 100 : 100;
          const burnState = pct <= 5 ? "critical" : pct <= 20 ? "warn" : "ok";
          const outlierUser = deptUsers.find((u) => u.tool === t.name.split(" ")[0] && isOutlierHour(u.peakHour));
          return (
            <div key={t.id} className="rounded-lg bg-canvas hairline p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl text-primary">{t.logoEmoji}</span>
                    <h3 className="text-display-sm text-ink">{t.name}</h3>
                  </div>
                  <p className="text-[13px] text-muted-foreground">{t.category} · {t.pricingModel}</p>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[20px] text-ink">${t.monthlySpend.toLocaleString()}</div>
                  <div className="text-[12px] text-muted-foreground">this month</div>
                </div>
              </div>

              {t.creditsTotal > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="caption-uppercase text-muted-foreground flex items-center gap-1.5">
                      <Flame className="h-3 w-3" /> Burn-rate forecast
                    </span>
                    <span className={cn(
                      "font-mono text-[12px] px-2 py-0.5 rounded-md",
                      burnState === "critical" && "bg-destructive text-destructive-foreground animate-pulse",
                      burnState === "warn" && "bg-accent-amber text-ink",
                      burnState === "ok" && "bg-surface-card text-body",
                    )}>
                      Exhausts in {daysLeft}d
                    </span>
                  </div>
                  <div className="h-2 bg-surface-soft rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full transition-all",
                        burnState === "critical" && "bg-destructive animate-pulse",
                        burnState === "warn" && "bg-accent-amber",
                        burnState === "ok" && "bg-primary",
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-muted-foreground font-mono mt-1.5">
                    <span>${t.creditsRemaining.toLocaleString()} left</span>
                    <span>of ${t.creditsTotal.toLocaleString()}</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <span className="caption-uppercase text-muted-foreground mb-2 block">Peak hours</span>
                <Heatmap hours={t.hourly} />
              </div>

              {outlierUser && (
                <div className="rounded-md bg-destructive/8 border border-destructive/30 p-3 flex items-start gap-2 mb-4">
                  <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
                  <div className="text-[13px] text-body-strong">
                    <span className="font-medium text-destructive">Outlier:</span> {outlierUser.name} consumed{" "}
                    <span className="font-mono">{outlierUser.tokens.toLocaleString() || `$${outlierUser.spend}`}</span>{" "}
                    tokens at <span className="font-mono">{outlierUser.peakHour}:00</span> (WFH)
                  </div>
                </div>
              )}

              <div>
                <span className="caption-uppercase text-muted-foreground mb-2 block">Top users</span>
                <div className="space-y-2">
                  {deptUsers.filter(u => u.tool === t.name.split(" ")[0]).slice(0, 3).map((u) => (
                    <UserRow key={u.name} u={u} />
                  ))}
                  {deptUsers.filter(u => u.tool === t.name.split(" ")[0]).length === 0 &&
                    deptUsers.slice(0, 2).map((u) => <UserRow key={u.name} u={u} />)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Department peak chart */}
      <div className="rounded-lg surface-dark p-8">
        <div className="flex items-baseline justify-between mb-1">
          <h2 className="text-display-sm font-display">Department peak intensity</h2>
          <span className="text-[13px] text-on-dark-soft">Tokens / hour · {dept}</span>
        </div>
        <p className="text-[14px] text-on-dark/80 mb-6 max-w-2xl">
          When does {dept.toLowerCase()} actually use AI? Anything past 19:00 is flagged.
        </p>
        <div className="h-[240px] -mx-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptTools[0]?.hourly.map((v, i) => ({ hour: `${i}`, v: Math.round(v * 100) })) ?? []}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="hour" stroke="var(--color-on-dark-soft)" tickLine={false} axisLine={false} fontSize={11} />
              <YAxis stroke="var(--color-on-dark-soft)" tickLine={false} axisLine={false} fontSize={11} />
              <Tooltip
                contentStyle={{ background: "var(--color-canvas)", border: "none", borderRadius: 8, color: "var(--color-ink)", fontSize: 12 }}
                formatter={(v: number) => [`${v}%`, "Intensity"]}
              />
              <Bar dataKey="v" fill="var(--color-primary)" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function UserRow({ u }: { u: { name: string; initials: string; tool: string; spend: number; peakHour: number; status: "WFH" | "Office" } }) {
  const StatusIcon = u.status === "WFH" ? Home : Building2;
  const outlier = isOutlierHour(u.peakHour);
  return (
    <div className="flex items-center gap-3 text-[13px]">
      <div className="h-7 w-7 rounded-full bg-surface-cream-strong flex items-center justify-center font-medium text-ink text-[11px]">
        {u.initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-ink font-medium">{u.name}</div>
      </div>
      <span className={cn(
        "text-[11px] px-2 py-0.5 rounded-full flex items-center gap-1 font-medium",
        u.status === "WFH" ? "bg-accent-amber/20 text-ink" : "bg-accent-teal/20 text-ink"
      )}>
        <StatusIcon className="h-3 w-3" /> {u.status}
      </span>
      <span className={cn("font-mono text-[12px]", outlier ? "text-destructive" : "text-body")}>
        {u.peakHour}:00
      </span>
      <span className="font-mono text-[12px] text-ink min-w-[52px] text-right">${u.spend}</span>
    </div>
  );
}
