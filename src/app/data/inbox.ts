export type InboxItemType = "approval" | "error" | "needs_review" | "notification";
export type InboxUrgency = "low" | "medium" | "high" | "critical";

export interface InboxItem {
  id: string;
  title: string;
  business: string;
  type: InboxItemType;
  summary: string;
  confidence?: number;
  urgency: InboxUrgency;
  createdAt: string;
  availableActions: ("approve" | "edit" | "reject" | "review" | "retry" | "dismiss" | "escalate")[];
}

export const INBOX_ITEMS: InboxItem[] = [
  {
    id: "1",
    title: "Approve generated quote for bulk order",
    business: "Merch",
    type: "approval",
    summary: "Quote for 500 units ready. Review pricing and terms before sending to client.",
    confidence: 92,
    urgency: "high",
    createdAt: "15 min ago",
    availableActions: ["approve", "edit", "reject"],
  },
  {
    id: "2",
    title: "Approve website proposal before sending",
    business: "Website Agency",
    type: "approval",
    summary: "Proposal for Johnson Law redesign is ready. Confirm scope and pricing.",
    confidence: 88,
    urgency: "medium",
    createdAt: "32 min ago",
    availableActions: ["approve", "edit", "reject"],
  },
  {
    id: "3",
    title: "Review trading research summary",
    business: "Trading Research",
    type: "needs_review",
    summary: "Daily sector summary generated. Low confidence on 2 signals — recommend review.",
    confidence: 76,
    urgency: "medium",
    createdAt: "1 hr ago",
    availableActions: ["review", "approve", "dismiss"],
  },
  {
    id: "4",
    title: "Review real estate outreach draft",
    business: "Real Estate Leads",
    type: "needs_review",
    summary: "Draft sequence for Downtown listing. Personalization score below threshold.",
    confidence: 82,
    urgency: "low",
    createdAt: "1 hr ago",
    availableActions: ["review", "approve", "edit", "reject"],
  },
  {
    id: "5",
    title: "Resolve failed automation — email delivery",
    business: "General Ops",
    type: "error",
    summary: "Follow-up Agent failed: SMTP timeout. Retry or inspect logs.",
    urgency: "high",
    createdAt: "45 min ago",
    availableActions: ["retry", "escalate", "dismiss"],
  },
  {
    id: "6",
    title: "Approve business goal change",
    business: "Merch",
    type: "approval",
    summary: "Agent suggests raising daily revenue goal from $12K to $14K based on trend.",
    confidence: 85,
    urgency: "low",
    createdAt: "2 hrs ago",
    availableActions: ["approve", "edit", "reject"],
  },
  {
    id: "7",
    title: "Review low-confidence action",
    business: "Website Agency",
    type: "needs_review",
    summary: "Scheduling agent proposed a meeting time with 68% confidence. Client has complex calendar.",
    confidence: 68,
    urgency: "medium",
    createdAt: "2 hrs ago",
    availableActions: ["review", "approve", "reject"],
  },
  {
    id: "8",
    title: "Inspect agent error — rate limit",
    business: "Trading Research",
    type: "error",
    summary: "Data pipeline hit API rate limit. Next retry in 1 hour or escalate to adjust schedule.",
    urgency: "critical",
    createdAt: "25 min ago",
    availableActions: ["retry", "escalate", "dismiss"],
  },
  {
    id: "9",
    title: "Retry failed workflow step",
    business: "Real Estate Leads",
    type: "error",
    summary: "CRM sync step failed for lead batch. Connection was restored. Safe to retry.",
    urgency: "medium",
    createdAt: "1 hr ago",
    availableActions: ["retry", "escalate", "dismiss"],
  },
  {
    id: "10",
    title: "Deployment completed — no action needed",
    business: "Website Agency",
    type: "notification",
    summary: "johnson-law.com deployed successfully. Optional: view deployment log.",
    urgency: "low",
    createdAt: "8 min ago",
    availableActions: ["dismiss"],
  },
  {
    id: "11",
    title: "Inventory alert: SKU below threshold",
    business: "Merch",
    type: "notification",
    summary: "SKU M-12 has 23 units left. Reorder point is 50.",
    urgency: "medium",
    createdAt: "1 hr ago",
    availableActions: ["review", "dismiss"],
  },
  {
    id: "12",
    title: "Pricing override requested by agent",
    business: "Merch",
    type: "approval",
    summary: "Bulk order qualifies for 8% discount. Approve override to apply.",
    confidence: 94,
    urgency: "high",
    createdAt: "20 min ago",
    availableActions: ["approve", "edit", "reject"],
  },
];

export const INBOX_CATEGORIES: { id: InboxItemType; label: string }[] = [
  { id: "approval", label: "Approvals" },
  { id: "error", label: "Errors" },
  { id: "needs_review", label: "Needs Review" },
  { id: "notification", label: "Notifications" },
];

export function getInboxItemsByType(type: InboxItemType): InboxItem[] {
  return INBOX_ITEMS.filter((i) => i.type === type);
}
