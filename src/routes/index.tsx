import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { DollarSign, Users, Activity, AlertTriangle, Clock, Calendar } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { StatCard } from "@/components/dashboard/StatCard";
import { Heatmap } from "@/components/dashboard/Heatmap";
import { Button } from "@/components/ui/button";
import { tools, spendSeries, users } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Command Dashboard — AI FinOps" },
      { name: "description", content: "The pulse of your enterprise AI spend." },
    ],
  }),
});

function Dashboard() {
  const totalSpend = tools.reduce((s, t) => s + t.monthlySpend, 0);
  const totalUsers = users.length + 132;
  const expiring = tools.filter((t) => t.expiresInDays <= 14).sort((a, b) => a.expiresInDays - b.expiresInDays);
  const activeTools = tools.length;

  return (
    <div className="px-12 py-12 max-w-[1400px] mx-auto">
      <PageHeader
        eyebrow="Command Dashboard"
        title="The pulse of your AI estate."
        description="Live spend, lifecycle, and intensity across every model and seat in the company."
        actions={
          <>
            <Button variant="outline" className="rounded-md border-hairline bg-canvas h-10">Export</Button>
            <Button className="rounded-md h-10 bg-primary hover:bg-primary-active text-primary-foreground">New report</Button>
          </>
        }
      />

      <div className="grid grid-cols-4 gap-4 mb-10">
        <StatCard label="Monthly spend" value={`$${(totalSpend / 1000).toFixed(1)}k`} delta="↑ 12.4% vs last mo" trend="up" icon={<DollarSign className="h-4 w-4" />} variant="dark" />
        <StatCard label="Active tools" value={String(activeTools)} delta={`${tools.filter(t=>t.invoiceStatus==="Pending").length} pending invoice`} icon={<Activity className="h-4 w-4" />} />
        <StatCard label="Total users" value={String(totalUsers)} delta="+8 this week" trend="up" icon={<Users className="h-4 w-4" />} />
        <StatCard label="Critical alerts" value={String(expiring.length)} delta="Plans expiring ≤ 14d" icon={<AlertTriangle className="h-4 w-4" />} variant="coral" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-10">
        {/* Spend chart - 2 cols */}
        <div className="col-span-2 rounded-lg bg-surface-card p-8">
          <div className="flex items-baseline justify-between mb-1">
            <h2 className="text-display-sm text-ink">Spend velocity</h2>
            <span className="text-[13px] text-muted-foreground">Last 30 days</span>
          </div>
          <p className="text-[14px] text-body mb-6">Daily aggregate across all connected AI tools.</p>
          <div className="h-[260px] -mx-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={spendSeries} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-hairline)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" tickLine={false} axisLine={false} fontSize={11} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-surface-dark)",
                    border: "none",
                    borderRadius: 8,
                    color: "var(--color-on-dark)",
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "var(--color-on-dark-soft)" }}
                  formatter={(v: number) => [`$${v}`, "Spend"]}
                />
                <Area type="monotone" dataKey="spend" stroke="var(--color-primary)" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plan expiry */}
        <div className="rounded-lg surface-dark p-8">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="h-4 w-4 text-primary" />
            <span className="caption-uppercase text-on-dark-soft">Plan expiry</span>
          </div>
          <h2 className="text-display-sm font-display mb-6">Renewals incoming.</h2>
          <ul className="space-y-4">
            {expiring.slice(0, 5).map((t) => {
              const urgent = t.expiresInDays <= 5;
              return (
                <li key={t.id} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0">
                  <div>
                    <div className="text-[14px] font-medium">{t.name}</div>
                    <div className="text-[12px] text-on-dark-soft">{t.renewsOn}</div>
                  </div>
                  <div className={`font-mono text-[13px] px-2.5 py-1 rounded-md ${urgent ? "bg-primary text-primary-foreground" : "bg-surface-dark-elevated text-on-dark"}`}>
                    {t.expiresInDays}d
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Tool spend breakdown */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="col-span-1 rounded-lg bg-canvas hairline p-8">
          <h3 className="text-display-sm text-ink mb-1">Spend by tool</h3>
          <p className="text-[13px] text-muted-foreground mb-6">This billing cycle</p>
          <div className="space-y-4">
            {tools.slice().sort((a,b)=>b.monthlySpend-a.monthlySpend).map((t) => {
              const pct = (t.monthlySpend / totalSpend) * 100;
              return (
                <div key={t.id}>
                  <div className="flex items-center justify-between text-[13px] mb-1.5">
                    <span className="flex items-center gap-2">
                      <span className="text-base text-primary">{t.logoEmoji}</span>
                      <span className="text-ink font-medium">{t.name}</span>
                    </span>
                    <span className="font-mono text-body">${t.monthlySpend.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 bg-surface-soft rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calendar strip */}
        <div className="col-span-2 rounded-lg bg-surface-card p-8">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="h-4 w-4 text-ink" />
            <span className="caption-uppercase text-muted-foreground">Renewal calendar</span>
          </div>
          <h3 className="text-display-sm text-ink mb-6">Next 60 days</h3>
          <div className="relative">
            <div className="grid grid-cols-12 gap-1 mb-4">
              {Array.from({ length: 60 }, (_, i) => {
                const renewal = tools.find((t) => t.expiresInDays === i);
                return (
                  <div
                    key={i}
                    className={`h-12 rounded-sm flex items-end justify-center text-[9px] font-mono ${
                      renewal ? "bg-primary text-primary-foreground" : "bg-canvas hairline text-muted-foreground"
                    }`}
                    title={renewal ? `${renewal.name} — Day ${i}` : `Day ${i}`}
                  >
                    {i % 5 === 0 ? i : ""}
                  </div>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {expiring.map((t) => (
                <Badge key={t.id} variant="outline" className="rounded-full border-hairline bg-canvas text-ink font-normal">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                  {t.name} · {t.expiresInDays}d
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tool heatmaps */}
      <div className="rounded-lg bg-canvas hairline p-8">
        <div className="flex items-baseline justify-between mb-1">
          <h2 className="text-display-sm text-ink">Tool heatmaps</h2>
          <span className="text-[13px] text-muted-foreground">24-hour intensity · today</span>
        </div>
        <p className="text-[14px] text-body mb-8">Red cells flag <span className="text-destructive font-medium">night-time outlier usage</span> (7pm–5am).</p>
        <div className="grid grid-cols-2 gap-x-12 gap-y-8">
          {tools.slice(0, 6).map((t) => (
            <div key={t.id}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg text-primary">{t.logoEmoji}</span>
                  <span className="text-[15px] font-medium text-ink">{t.name}</span>
                </div>
                <span className="caption-uppercase text-muted-foreground">{t.category}</span>
              </div>
              <Heatmap hours={t.hourly} brand="var(--color-primary)" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
