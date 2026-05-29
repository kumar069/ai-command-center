import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shield, Bell, DollarSign, Users } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({
    meta: [
      { title: "Settings — AI FinOps" },
      { name: "description", content: "Roles, budgets, and notifications." },
    ],
  }),
});

const roles = [
  { name: "Sarah Chen", role: "Admin", email: "sarah@acme.com" },
  { name: "Arbaj Khan", role: "Editor", email: "arbaj@acme.com" },
  { name: "Priya Shah", role: "Viewer", email: "priya@acme.com" },
  { name: "Marcus Lee", role: "Viewer", email: "marcus@acme.com" },
];

function SettingsPage() {
  const [budget, setBudget] = useState([25000]);
  return (
    <div className="px-12 py-12 max-w-[1100px] mx-auto">
      <PageHeader
        eyebrow="Settings"
        title="The control room."
        description="Roles, thresholds, and the alerts that wake you at 3am — or don't."
      />

      <div className="space-y-6">
        {/* Budgets */}
        <Section icon={<DollarSign className="h-4 w-4" />} title="Global budget thresholds" desc="Trigger an alert when monthly spend crosses these lines.">
          <div className="space-y-6">
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <label className="text-[14px] text-body">Monthly cap</label>
                <span className="font-mono text-[18px] text-ink">${budget[0].toLocaleString()}</span>
              </div>
              <Slider value={budget} onValueChange={setBudget} min={5000} max={100000} step={1000} />
              <div className="flex justify-between text-[11px] text-muted-foreground font-mono mt-2">
                <span>$5k</span><span>$50k</span><span>$100k</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <ThresholdCard pct="50%" label="Notify" />
              <ThresholdCard pct="80%" label="Warn" amber />
              <ThresholdCard pct="95%" label="Freeze new tools" coral />
            </div>
          </div>
        </Section>

        {/* RBAC */}
        <Section icon={<Shield className="h-4 w-4" />} title="Role-based access" desc="Who sees what across the dashboard.">
          <div className="space-y-2">
            {roles.map((r) => (
              <div key={r.email} className="flex items-center justify-between py-3 px-4 rounded-md bg-surface-soft">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-surface-cream-strong flex items-center justify-center text-[12px] font-medium">
                    {r.name.split(" ").map(s => s[0]).join("")}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium text-ink">{r.name}</div>
                    <div className="text-[12px] text-muted-foreground">{r.email}</div>
                  </div>
                </div>
                <Badge variant="outline" className="rounded-full border-hairline bg-canvas font-normal">{r.role}</Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full rounded-md border-dashed border-hairline bg-canvas mt-3 h-11">
              <Users className="h-4 w-4 mr-2" /> Invite teammate
            </Button>
          </div>
        </Section>

        {/* Notifications */}
        <Section icon={<Bell className="h-4 w-4" />} title="Notifications" desc="Where and when we ping you.">
          <div className="space-y-4">
            <Toggle label="Plan expiry (7 days out)" defaultOn />
            <Toggle label="Burn-rate critical (≤5% credits)" defaultOn />
            <Toggle label="Night-time outlier usage (7pm–5am)" defaultOn />
            <Toggle label="New invoice ready" />
            <Toggle label="Optimization opportunity (≥$500/yr)" defaultOn />
            <div className="pt-4 border-t border-hairline">
              <label className="caption-uppercase text-muted-foreground mb-2 block">Alert email</label>
              <Input defaultValue="cto@acme.com" className="bg-surface-soft border-hairline rounded-md max-w-sm" />
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ icon, title, desc, children }: { icon: React.ReactNode; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-canvas hairline p-8">
      <div className="flex items-start gap-4 mb-6 pb-6 border-b border-hairline-soft">
        <div className="h-9 w-9 rounded-md bg-surface-card flex items-center justify-center text-ink">{icon}</div>
        <div>
          <h2 className="text-display-sm text-ink">{title}</h2>
          <p className="text-[13px] text-muted-foreground mt-1">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Toggle({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[14px] text-body">{label}</span>
      <Switch defaultChecked={defaultOn} />
    </div>
  );
}

function ThresholdCard({ pct, label, amber, coral }: { pct: string; label: string; amber?: boolean; coral?: boolean }) {
  return (
    <div className={`rounded-md p-4 ${
      coral ? "bg-primary text-primary-foreground" :
      amber ? "bg-accent-amber/30 text-ink" :
      "bg-surface-card text-ink"
    }`}>
      <div className="font-display text-[28px]">{pct}</div>
      <div className="text-[12px] opacity-80">{label}</div>
    </div>
  );
}
