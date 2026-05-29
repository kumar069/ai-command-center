export type Department = "Engineering" | "Design" | "Marketing" | "Ops";

export type WorkStatus = "Office" | "WFH";

export type Tool = {
  id: string;
  name: string;
  category: string;
  pricingModel: "Per-seat" | "Per-token" | "Hybrid";
  monthlySpend: number;
  creditsRemaining: number; // dollars
  creditsTotal: number;
  avgDailySpend: number;
  expiresInDays: number;
  renewsOn: string; // ISO date
  departments: Department[];
  seats?: number;
  pricePerSeat?: number;
  pricePerMTokens?: number;
  // 24h usage intensity 0-1
  hourly: number[];
  invoiceStatus: "Paid" | "Pending";
  lastInvoice: number;
  logoEmoji: string;
  brand: string; // hex
};

const h = (peak: number[], base = 0.05): number[] =>
  Array.from({ length: 24 }, (_, i) => {
    const p = peak.find((x) => Math.abs(x - i) <= 2);
    if (p === undefined) return base + Math.random() * 0.08;
    const dist = Math.abs(p - i);
    return Math.min(1, base + (1 - dist / 3) * (0.7 + Math.random() * 0.3));
  });

export const tools: Tool[] = [
  {
    id: "openai",
    name: "OpenAI",
    category: "LLM API",
    pricingModel: "Per-token",
    monthlySpend: 8420,
    creditsRemaining: 3180,
    creditsTotal: 10000,
    avgDailySpend: 265,
    expiresInDays: 12,
    renewsOn: "2026-05-13",
    departments: ["Engineering", "Marketing", "Ops"],
    pricePerMTokens: 15,
    hourly: h([10, 14, 22]),
    invoiceStatus: "Pending",
    lastInvoice: 8420,
    logoEmoji: "◎",
    brand: "#10a37f",
  },
  {
    id: "claude",
    name: "Claude Enterprise",
    category: "LLM API",
    pricingModel: "Hybrid",
    monthlySpend: 6200,
    creditsRemaining: 1800,
    creditsTotal: 8000,
    avgDailySpend: 220,
    expiresInDays: 4,
    renewsOn: "2026-05-05",
    departments: ["Engineering", "Design", "Marketing"],
    seats: 24,
    pricePerSeat: 60,
    hourly: h([11, 15, 21, 2]),
    invoiceStatus: "Paid",
    lastInvoice: 6200,
    logoEmoji: "✦",
    brand: "#cc785c",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    category: "Code Assist",
    pricingModel: "Per-seat",
    monthlySpend: 1900,
    creditsRemaining: 0,
    creditsTotal: 0,
    avgDailySpend: 63,
    expiresInDays: 47,
    renewsOn: "2026-06-17",
    departments: ["Engineering"],
    seats: 38,
    pricePerSeat: 49,
    hourly: h([10, 14, 16]),
    invoiceStatus: "Paid",
    lastInvoice: 1862,
    logoEmoji: "⌥",
    brand: "#24292f",
  },
  {
    id: "midjourney",
    name: "Midjourney",
    category: "Image Gen",
    pricingModel: "Per-seat",
    monthlySpend: 720,
    creditsRemaining: 0,
    creditsTotal: 0,
    avgDailySpend: 24,
    expiresInDays: 21,
    renewsOn: "2026-05-22",
    departments: ["Design", "Marketing"],
    seats: 12,
    pricePerSeat: 60,
    hourly: h([13, 15, 23]),
    invoiceStatus: "Paid",
    lastInvoice: 720,
    logoEmoji: "✺",
    brand: "#000000",
  },
  {
    id: "cursor",
    name: "Cursor",
    category: "Code Assist",
    pricingModel: "Per-seat",
    monthlySpend: 1640,
    creditsRemaining: 0,
    creditsTotal: 0,
    avgDailySpend: 55,
    expiresInDays: 9,
    renewsOn: "2026-05-10",
    departments: ["Engineering"],
    seats: 41,
    pricePerSeat: 40,
    hourly: h([10, 14, 20, 1]),
    invoiceStatus: "Pending",
    lastInvoice: 1640,
    logoEmoji: "▲",
    brand: "#000000",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    category: "Research",
    pricingModel: "Per-seat",
    monthlySpend: 480,
    creditsRemaining: 0,
    creditsTotal: 0,
    avgDailySpend: 16,
    expiresInDays: 33,
    renewsOn: "2026-06-03",
    departments: ["Marketing", "Ops"],
    seats: 24,
    pricePerSeat: 20,
    hourly: h([9, 13, 16]),
    invoiceStatus: "Paid",
    lastInvoice: 480,
    logoEmoji: "◐",
    brand: "#20808d",
  },
  {
    id: "runway",
    name: "Runway",
    category: "Video Gen",
    pricingModel: "Per-seat",
    monthlySpend: 360,
    creditsRemaining: 0,
    creditsTotal: 0,
    avgDailySpend: 12,
    expiresInDays: 60,
    renewsOn: "2026-06-30",
    departments: ["Design"],
    seats: 6,
    pricePerSeat: 60,
    hourly: h([11, 14, 17]),
    invoiceStatus: "Paid",
    lastInvoice: 360,
    logoEmoji: "◢",
    brand: "#000000",
  },
];

export type UserUsage = {
  name: string;
  initials: string;
  department: Department;
  status: WorkStatus;
  tool: string;
  spend: number;
  tokens: number;
  peakHour: number; // 0-23
};

export const users: UserUsage[] = [
  { name: "Arbaj Khan", initials: "AK", department: "Engineering", status: "WFH", tool: "OpenAI", spend: 1840, tokens: 512000, peakHour: 2 },
  { name: "Priya Shah", initials: "PS", department: "Engineering", status: "Office", tool: "Cursor", spend: 980, tokens: 0, peakHour: 14 },
  { name: "Marcus Lee", initials: "ML", department: "Engineering", status: "Office", tool: "Copilot", spend: 740, tokens: 0, peakHour: 11 },
  { name: "Sana Iyer", initials: "SI", department: "Engineering", status: "WFH", tool: "Claude", spend: 1320, tokens: 380000, peakHour: 23 },
  { name: "Rahul Verma", initials: "RV", department: "Design", status: "Office", tool: "Midjourney", spend: 380, tokens: 0, peakHour: 15 },
  { name: "Emma Cole", initials: "EC", department: "Design", status: "WFH", tool: "Runway", spend: 220, tokens: 0, peakHour: 11 },
  { name: "Devon Park", initials: "DP", department: "Marketing", status: "Office", tool: "Claude", spend: 540, tokens: 160000, peakHour: 13 },
  { name: "Lina Romero", initials: "LR", department: "Marketing", status: "WFH", tool: "Perplexity", spend: 160, tokens: 0, peakHour: 21 },
  { name: "Kenji Watt", initials: "KW", department: "Ops", status: "Office", tool: "OpenAI", spend: 420, tokens: 110000, peakHour: 10 },
];

// 30 days of total spend
export const spendSeries = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  const base = 540 + Math.sin(i / 4) * 80 + Math.random() * 120;
  return {
    date: d.toISOString().slice(5, 10),
    spend: Math.round(base),
  };
});

export const marketplaceTools = [
  { name: "Replit Agent", category: "Code Assist", desc: "Autonomous coding agent for prototyping.", price: "$25/seat/mo", emoji: "◆" },
  { name: "Anthropic Workbench", category: "LLM API", desc: "Prompt engineering & evals platform.", price: "Per-token", emoji: "✦" },
  { name: "Notion AI", category: "Productivity", desc: "AI inside docs and wikis.", price: "$10/seat/mo", emoji: "◼" },
  { name: "Linear AI", category: "Project Mgmt", desc: "Issue triage and roadmap insights.", price: "$8/seat/mo", emoji: "◐" },
  { name: "Vercel v0", category: "Code Assist", desc: "AI UI generation from prompts.", price: "$20/seat/mo", emoji: "▲" },
  { name: "Pinecone", category: "Vector DB", desc: "Managed vector search for RAG.", price: "Per-token", emoji: "◉" },
  { name: "ElevenLabs", category: "Voice Gen", desc: "Realtime voice synthesis API.", price: "Per-token", emoji: "◈" },
  { name: "Supabase Vector", category: "Vector DB", desc: "Postgres vector store.", price: "Per-token", emoji: "◇" },
];

export const isOutlierHour = (hour: number) => hour >= 19 || hour < 5;
