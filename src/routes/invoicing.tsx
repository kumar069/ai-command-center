import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Download, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { tools } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/invoicing")({
  component: InvoicingPage,
  head: () => ({
    meta: [
      { title: "Invoicing & Renewals — AI FinOps" },
      { name: "description", content: "The ledger of every AI subscription, invoice, and renewal." },
    ],
  }),
});

const optimizations = [
  { tool: "GitHub Copilot", saving: 1200, action: "Switch to annual billing" },
  { tool: "Cursor", saving: 820, action: "Consolidate to Team plan" },
  { tool: "OpenAI", saving: 2400, action: "Move steady traffic to GPT-4o-mini" },
];

function InvoicingPage() {
  const totalAnnual = tools.reduce((s, t) => s + t.monthlySpend * 12, 0);
  const totalSavings = optimizations.reduce((s, o) => s + o.saving, 0);
  return (
    <div className="px-12 py-12 max-w-[1400px] mx-auto">
      <PageHeader
        eyebrow="Invoicing & Renewals"
        title="The ledger."
        description="Every line item, every renewal, every dollar — one editorial spread."
        actions={
          <Button variant="outline" className="rounded-md border-hairline bg-canvas h-10">
            <Download className="h-4 w-4 mr-2" /> Export CSV
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="rounded-lg bg-surface-card p-6">
          <span className="caption-uppercase text-muted-foreground">Annualized run-rate</span>
          <div className="text-display-md font-display mt-3 text-ink">${(totalAnnual/1000).toFixed(0)}k</div>
        </div>
        <div className="rounded-lg bg-surface-card p-6">
          <span className="caption-uppercase text-muted-foreground">Active contracts</span>
          <div className="text-display-md font-display mt-3 text-ink">{tools.length}</div>
        </div>
        <div className="rounded-lg bg-primary p-6 text-primary-foreground">
          <span className="caption-uppercase opacity-80">Optimization savings available</span>
          <div className="text-display-md font-display mt-3">${totalSavings.toLocaleString()}/yr</div>
        </div>
      </div>

      {/* Pricing breakdown table */}
      <div className="rounded-lg bg-canvas hairline overflow-hidden mb-10">
        <div className="px-8 py-6 border-b border-hairline">
          <h2 className="text-display-sm text-ink">Pricing & renewals</h2>
          <p className="text-[13px] text-muted-foreground mt-1">Granular per-tool breakdown.</p>
        </div>
        <table className="w-full text-[14px]">
          <thead className="bg-surface-soft text-muted-foreground">
            <tr>
              <Th>Tool</Th>
              <Th>Model</Th>
              <Th align="right">Unit price</Th>
              <Th align="right">Monthly</Th>
              <Th align="right">Renews</Th>
              <Th align="right">Status</Th>
              <Th></Th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.id} className="border-t border-hairline-soft hover:bg-surface-soft/50 transition-colors">
                <Td>
                  <div className="flex items-center gap-3">
                    <span className="text-lg text-primary">{t.logoEmoji}</span>
                    <div>
                      <div className="font-medium text-ink">{t.name}</div>
                      <div className="text-[12px] text-muted-foreground">{t.category}</div>
                    </div>
                  </div>
                </Td>
                <Td>
                  <Badge variant="outline" className="rounded-full font-normal border-hairline bg-canvas text-body">
                    {t.pricingModel}
                  </Badge>
                </Td>
                <Td align="right" mono>
                  {t.pricePerSeat ? `$${t.pricePerSeat}/seat` : t.pricePerMTokens ? `$${t.pricePerMTokens}/M tok` : "—"}
                </Td>
                <Td align="right" mono>${t.monthlySpend.toLocaleString()}</Td>
                <Td align="right" mono>{t.renewsOn}</Td>
                <Td align="right">
                  <span className={cn(
                    "text-[12px] px-2.5 py-0.5 rounded-full font-medium",
                    t.invoiceStatus === "Paid" ? "bg-success/15 text-success" : "bg-accent-amber/20 text-ink"
                  )}>
                    {t.invoiceStatus}
                  </span>
                </Td>
                <Td align="right">
                  <button className="text-primary text-[13px] font-medium hover:underline">View →</button>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Invoice repository */}
        <div className="col-span-2 rounded-lg bg-surface-card p-8">
          <h2 className="text-display-sm text-ink mb-1">Invoice repository</h2>
          <p className="text-[13px] text-muted-foreground mb-6">Last 6 months</p>
          <div className="space-y-1">
            {tools.map((t, i) => (
              <div key={t.id} className="flex items-center justify-between py-3 border-b border-hairline-soft last:border-0">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[12px] text-muted-foreground w-16">INV-{2400 + i}</span>
                  <span className="text-[14px] text-ink font-medium">{t.name}</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-[12px] text-muted-foreground">{t.renewsOn}</span>
                  <span className="font-mono text-[14px] text-ink w-20 text-right">${t.lastInvoice.toLocaleString()}</span>
                  <span className={cn(
                    "text-[11px] px-2 py-0.5 rounded-full font-medium w-16 text-center",
                    t.invoiceStatus === "Paid" ? "bg-success/15 text-success" : "bg-accent-amber/25 text-ink"
                  )}>
                    {t.invoiceStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optimization suggester */}
        <div className="rounded-lg surface-dark p-8">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="caption-uppercase text-on-dark-soft">Optimizer</span>
          </div>
          <h2 className="text-display-sm font-display mb-6">Save smarter.</h2>
          <div className="space-y-4">
            {optimizations.map((o) => (
              <div key={o.tool} className="rounded-md bg-surface-dark-elevated p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[14px] font-medium">{o.tool}</span>
                  <span className="font-mono text-primary text-[13px]">+${o.saving}/yr</span>
                </div>
                <p className="text-[12px] text-on-dark-soft mb-3">{o.action}</p>
                <button className="text-[12px] text-primary hover:underline flex items-center gap-1">
                  Apply <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Th({ children, align = "left" }: { children?: React.ReactNode; align?: "left" | "right" }) {
  return (
    <th className={cn("px-6 py-3 caption-uppercase font-medium", align === "right" && "text-right")}>
      {children}
    </th>
  );
}
function Td({ children, align = "left", mono = false }: { children: React.ReactNode; align?: "left" | "right"; mono?: boolean }) {
  return (
    <td className={cn("px-6 py-4 text-body", align === "right" && "text-right", mono && "font-mono text-ink")}>
      {children}
    </td>
  );
}
