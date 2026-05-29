import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Check, Search } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { marketplaceTools, tools } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/marketplace")({
  component: Marketplace,
  head: () => ({
    meta: [
      { title: "Tool Marketplace — AI FinOps" },
      { name: "description", content: "Discover and connect new AI tools to your stack." },
    ],
  }),
});

function Marketplace() {
  const [picked, setPicked] = useState<typeof marketplaceTools[number] | null>(null);
  const [query, setQuery] = useState("");
  const filtered = marketplaceTools.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="px-12 py-12 max-w-[1400px] mx-auto">
      <PageHeader
        eyebrow="Tool Marketplace"
        title="Connect what's next."
        description="A curated storefront of AI tools your teams want — wired up in minutes, not weeks."
      />

      {/* Connected tools */}
      <div className="rounded-lg bg-surface-card p-8 mb-10">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <h2 className="text-display-sm text-ink">Already connected</h2>
            <p className="text-[13px] text-muted-foreground mt-1">{tools.length} active integrations</p>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {tools.map((t) => (
            <div key={t.id} className="rounded-md bg-canvas hairline p-4 flex items-center gap-3">
              <span className="text-2xl text-primary">{t.logoEmoji}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-medium text-ink truncate">{t.name}</div>
                <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> Connected
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 80+ AI tools…"
            className="pl-9 bg-canvas border-hairline rounded-md h-10"
          />
        </div>
        <h2 className="text-display-sm text-ink ml-auto">Discover</h2>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {filtered.map((m) => (
          <div
            key={m.name}
            className="group rounded-lg bg-canvas hairline p-6 transition-all hover:border-ink/20 hover:shadow-[0_2px_12px_rgba(20,20,19,0.06)] flex flex-col"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-12 w-12 rounded-md bg-surface-card flex items-center justify-center text-2xl text-primary">
                {m.emoji}
              </div>
              <span className="caption-uppercase text-muted-foreground">{m.category}</span>
            </div>
            <h3 className="text-[18px] font-display text-ink mb-1.5">{m.name}</h3>
            <p className="text-[13px] text-body leading-relaxed mb-4 flex-1">{m.desc}</p>
            <div className="flex items-center justify-between pt-4 border-t border-hairline-soft">
              <span className="font-mono text-[13px] text-ink">{m.price}</span>
              <Button
                size="sm"
                onClick={() => setPicked(m)}
                className="rounded-md bg-primary hover:bg-primary-active text-primary-foreground h-8"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Connect
              </Button>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-3 text-[11px] text-muted-foreground flex justify-between">
              <a href="#" className="hover:text-primary underline">Setup docs</a>
              <a href="#" className="hover:text-primary underline">Pricing</a>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!picked} onOpenChange={() => setPicked(null)}>
        <DialogContent className="bg-canvas border-hairline rounded-lg max-w-md">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-md bg-surface-card flex items-center justify-center text-2xl text-primary">
                {picked?.emoji}
              </div>
              <div>
                <DialogTitle className="text-display-sm font-display text-ink">Connect {picked?.name}</DialogTitle>
                <DialogDescription className="text-[13px] text-muted-foreground">
                  3 steps · ~2 minutes
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Step n={1} title="Auth method" desc="API Key — standard for most providers" active />
            <div>
              <label className="caption-uppercase text-muted-foreground mb-2 block">API Key</label>
              <Input placeholder="sk-..." className="bg-surface-soft border-hairline rounded-md font-mono" />
            </div>
            <div>
              <label className="caption-uppercase text-muted-foreground mb-2 block">Webhook URL (optional)</label>
              <Input placeholder="https://yourdomain.com/webhook" className="bg-surface-soft border-hairline rounded-md font-mono text-[13px]" />
            </div>
            <Step n={2} title="Permissions" desc="Read usage, billing, and seat events" />
            <Step n={3} title="Confirm" desc="Tool will appear on your dashboard" />
          </div>
          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setPicked(null)} className="rounded-md border-hairline bg-canvas">Cancel</Button>
            <Button className="rounded-md bg-primary hover:bg-primary-active text-primary-foreground">
              <Check className="h-4 w-4 mr-2" /> Connect tool
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Step({ n, title, desc, active }: { n: number; title: string; desc: string; active?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div className={cn(
        "h-7 w-7 rounded-full flex items-center justify-center text-[12px] font-mono shrink-0",
        active ? "bg-primary text-primary-foreground" : "bg-surface-card text-body"
      )}>
        {n}
      </div>
      <div>
        <div className="text-[14px] font-medium text-ink">{title}</div>
        <div className="text-[12px] text-muted-foreground">{desc}</div>
      </div>
    </div>
  );
}
