export type BusinessStatus = "healthy" | "warning" | "error";
export type GoalStatus = "on_track" | "at_risk" | "off_track";

export interface BusinessGoal {
  id: string;
  label: string;
  target: string;
  current: string;
  unit?: string;
  status: GoalStatus;
  progressPercent: number;
}

export interface BusinessSummary {
  id: string;
  name: string;
  status: BusinessStatus;
  revenueToday: string;
  activeRuns: number;
  approvalsWaiting: number;
  errorsWaiting: number;
  summaryMetric: { label: string; value: string };
  automationSuccessRate: string;
  onTrack: boolean;
  goals: BusinessGoal[];
}

export interface ApprovalItem {
  title: string;
  confidence: number;
  summary?: string;
  urgency?: "low" | "medium" | "high";
}

export interface ActivityItem {
  action: string;
  target: string;
  time: string;
  status: "success" | "warning" | "error" | "info";
}

export interface PipelineItem {
  id: string;
  title: string;
  sublabel?: string;
  confidence?: number;
  priority?: "low" | "medium" | "high";
}
export interface PipelineStage {
  id: string;
  name: string;
  count: number;
  items: PipelineItem[];
}

export interface BusinessDetail extends BusinessSummary {
  automationSuccessRate: string;
  approvals: ApprovalItem[];
  activity: ActivityItem[];
  pipelineStages: PipelineStage[];
  revenueChartData: { date: string; revenue: number }[];
}

const PIPELINE_STAGES: { id: string; name: string; items: PipelineItem[] }[] = [
  { id: "leads", name: "Leads", items: [
    { id: "1", title: "Acme Corp", sublabel: "Inbound · 2 days", confidence: 72 },
    { id: "2", title: "GlobalTech", sublabel: "Referral", confidence: 88 },
    { id: "3", title: "Startup Co", sublabel: "Cold", priority: "high" },
  ]},
  { id: "qualified", name: "Qualified", items: [
    { id: "4", title: "Enterprise Inc", sublabel: "BANT passed", confidence: 91 },
    { id: "5", title: "Tech Solutions", sublabel: "Demo requested", priority: "medium" },
  ]},
  { id: "outreach", name: "Outreach", items: [
    { id: "6", title: "MegaCorp", sublabel: "2nd touch", confidence: 65 },
  ]},
  { id: "interested", name: "Interested", items: [
    { id: "7", title: "Beta Labs", sublabel: "Call scheduled", priority: "high" },
  ]},
  { id: "proposal", name: "Proposal Sent", items: [
    { id: "8", title: "Alpha Co", sublabel: "Sent 1 day ago", confidence: 78 },
  ]},
  { id: "closed", name: "Closed", items: [
    { id: "9", title: "Delta LLC", sublabel: "Won", priority: "low" },
  ]},
];

const REVENUE_CHART = [
  { date: "Mar 1", revenue: 4200 },
  { date: "Mar 2", revenue: 5800 },
  { date: "Mar 3", revenue: 5100 },
  { date: "Mar 4", revenue: 7200 },
  { date: "Mar 5", revenue: 6400 },
  { date: "Mar 6", revenue: 8900 },
  { date: "Mar 7", revenue: 7600 },
];

const goal = (
  id: string,
  label: string,
  target: string,
  current: string,
  progressPercent: number,
  status: GoalStatus
): BusinessGoal => ({ id, label, target, current, progressPercent, status });

export const BUSINESSES: BusinessDetail[] = [
  {
    id: "merch",
    name: "Merch",
    status: "healthy",
    revenueToday: "$12,440",
    activeRuns: 8,
    approvalsWaiting: 2,
    errorsWaiting: 0,
    summaryMetric: { label: "Orders completed today", value: "47" },
    automationSuccessRate: "96%",
    onTrack: true,
    goals: [
      goal("g1", "Daily revenue", "$12K", "$12,440", 100, "on_track"),
      goal("g2", "Weekly automation target", "50 runs", "38", 76, "at_risk"),
      goal("g3", "Quote turnaround", "< 2 hrs", "1.2 hrs", 100, "on_track"),
      goal("g4", "Fulfillment speed", "same day", "on track", 100, "on_track"),
    ],
    revenueChartData: REVENUE_CHART,
    pipelineStages: PIPELINE_STAGES.map((s) => ({ ...s, count: s.items.length })),
    approvals: [
      { title: "Approve new design batch for Store A", confidence: 92, summary: "3 variants ready for production.", urgency: "high" },
      { title: "Pricing override for bulk order", confidence: 87, summary: "Client requested 8% discount for 500+ units.", urgency: "medium" },
    ],
    activity: [
      { action: "Order fulfilled", target: "Batch #2847 — 120 units", time: "12 min ago", status: "success" },
      { action: "Inventory alert", target: "SKU M-12 below threshold", time: "1 hr ago", status: "warning" },
      { action: "New design submitted", target: "Store A — 3 variants", time: "2 hrs ago", status: "info" },
    ],
  },
  {
    id: "website-agency",
    name: "Website Agency",
    status: "healthy",
    revenueToday: "$8,200",
    activeRuns: 5,
    approvalsWaiting: 4,
    errorsWaiting: 0,
    summaryMetric: { label: "Qualified leads this week", value: "12" },
    automationSuccessRate: "94%",
    onTrack: true,
    goals: [
      goal("g1", "Daily revenue", "$8K", "$8,200", 100, "on_track"),
      goal("g2", "Sites delivered (week)", "4", "3", 75, "at_risk"),
      goal("g3", "Close rate", "> 25%", "28%", 100, "on_track"),
      goal("g4", "Response time", "< 1 hr", "45 min", 100, "on_track"),
    ],
    revenueChartData: REVENUE_CHART.map((d, i) => ({ ...d, revenue: d.revenue - i * 200 })),
    pipelineStages: PIPELINE_STAGES.map((s) => ({ ...s, count: s.items.length })),
    approvals: [
      { title: "Client copy approval — Johnson site", confidence: 88, summary: "Homepage and About copy ready for client sign-off.", urgency: "medium" },
      { title: "Final review — Martinez redesign", confidence: 95, summary: "All pages built; pending final QA.", urgency: "high" },
      { title: "Scope change — Thompson", confidence: 76, summary: "Client requested 2 additional pages. Estimate attached.", urgency: "low" },
      { title: "Launch checklist sign-off", confidence: 91, summary: "DNS and hosting verified. Ready to go live.", urgency: "high" },
    ],
    activity: [
      { action: "Deployment completed", target: "johnson-law.com", time: "8 min ago", status: "success" },
      { action: "Approval requested", target: "Martinez redesign", time: "45 min ago", status: "warning" },
      { action: "New lead", target: "Thompson Corp — discovery call", time: "1 hr ago", status: "info" },
    ],
  },
  {
    id: "trading-research",
    name: "Trading Research",
    status: "warning",
    revenueToday: "$2,100",
    activeRuns: 12,
    approvalsWaiting: 0,
    errorsWaiting: 1,
    summaryMetric: { label: "Research tasks completed", value: "24" },
    automationSuccessRate: "89%",
    onTrack: false,
    goals: [
      goal("g1", "Daily revenue", "$2.5K", "$2,100", 84, "at_risk"),
      goal("g2", "Research tasks (day)", "30", "24", 80, "at_risk"),
      goal("g3", "Signal confidence", "> 85%", "82%", 96, "off_track"),
      goal("g4", "Watchlist health", "100%", "94%", 94, "on_track"),
    ],
    revenueChartData: REVENUE_CHART.map((d) => ({ ...d, revenue: Math.floor(d.revenue * 0.4) })),
    pipelineStages: PIPELINE_STAGES.map((s) => ({ ...s, count: s.items.length })),
    approvals: [],
    activity: [
      { action: "Data pipeline error", target: "Source API rate limit", time: "25 min ago", status: "error" },
      { action: "Report generated", target: "Sector summary — Tech", time: "2 hrs ago", status: "success" },
      { action: "Alert triggered", target: "Volatility threshold", time: "3 hrs ago", status: "warning" },
    ],
  },
  {
    id: "real-estate-leads",
    name: "Real Estate Leads",
    status: "healthy",
    revenueToday: "$18,600",
    activeRuns: 6,
    approvalsWaiting: 3,
    errorsWaiting: 0,
    summaryMetric: { label: "Leads qualified today", value: "18" },
    automationSuccessRate: "97%",
    onTrack: true,
    goals: [
      goal("g1", "Daily revenue", "$18K", "$18,600", 100, "on_track"),
      goal("g2", "Outreach volume (week)", "200", "156", 78, "at_risk"),
      goal("g3", "Response rate", "> 15%", "18%", 100, "on_track"),
      goal("g4", "Lead quality score", "> 8", "8.4", 100, "on_track"),
    ],
    revenueChartData: REVENUE_CHART.map((d, i) => ({ ...d, revenue: 2000 + i * 400 })),
    pipelineStages: PIPELINE_STAGES.map((s) => ({ ...s, count: s.items.length })),
    approvals: [
      { title: "Hot lead handoff — Downtown listing", confidence: 94, summary: "Lead requested tour. Assign to agent.", urgency: "high" },
      { title: "Follow-up sequence approval", confidence: 82, summary: "5-email sequence for new listing leads.", urgency: "low" },
      { title: "CRM merge conflict", confidence: 78, summary: "Duplicate contact; choose which record to keep.", urgency: "medium" },
    ],
    activity: [
      { action: "Lead assigned", target: "Downtown — 2 bed", time: "5 min ago", status: "success" },
      { action: "Sequence completed", target: "Smith — 3 touchpoints", time: "1 hr ago", status: "success" },
      { action: "New lead", target: "Zillow — High intent", time: "2 hrs ago", status: "info" },
    ],
  },
  {
    id: "general-ops",
    name: "General Ops",
    status: "healthy",
    revenueToday: "$5,820",
    activeRuns: 9,
    approvalsWaiting: 1,
    errorsWaiting: 0,
    summaryMetric: { label: "Task completion rate", value: "98%" },
    automationSuccessRate: "95%",
    onTrack: true,
    goals: [
      goal("g1", "Daily revenue", "$5K", "$5,820", 100, "on_track"),
      goal("g2", "Task completion", "> 95%", "98%", 100, "on_track"),
      goal("g3", "Automation uptime", "99.5%", "99.2%", 99, "on_track"),
      goal("g4", "System health", "green", "green", 100, "on_track"),
    ],
    revenueChartData: REVENUE_CHART.map((d) => ({ ...d, revenue: Math.floor(d.revenue * 0.7) })),
    pipelineStages: PIPELINE_STAGES.map((s) => ({ ...s, count: s.items.length })),
    approvals: [
      { title: "Vendor invoice approval", confidence: 88, summary: "Monthly API subscription. Amount matches contract.", urgency: "low" },
    ],
    activity: [
      { action: "Workflow completed", target: "Daily sync — 3 systems", time: "15 min ago", status: "success" },
      { action: "Scheduled run", target: "Report export — 12 tasks", time: "1 hr ago", status: "success" },
      { action: "Alert", target: "Slack integration check", time: "2 hrs ago", status: "info" },
    ],
  },
];

export function getBusinessById(id: string): BusinessDetail | undefined {
  return BUSINESSES.find((b) => b.id === id);
}
