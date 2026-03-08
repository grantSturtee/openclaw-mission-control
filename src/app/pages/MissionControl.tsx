import { Link } from "react-router";
import {
  DollarSign,
  Activity,
  Zap,
  Target,
  CheckSquare,
  XSquare,
  Edit,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { BUSINESSES } from "../data/businesses";
import type { BusinessSummary } from "../data/businesses";
import type { BusinessGoal } from "../data/businesses";

// Compact KPI Card — icon (dark neutral), value, label; no progress bars or accent colors
function KPICard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: (props: { className?: string }) => JSX.Element;
}) {
  return (
    <div className="bg-white rounded-lg p-2.5 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-gray-800 flex-shrink-0" />
        <div className="min-w-0">
          <p className="text-base font-semibold text-gray-900 truncate tabular-nums">
            {value}
          </p>
          <p className="text-xs text-gray-500 truncate">{title}</p>
        </div>
      </div>
    </div>
  );
}

// Approval Item Component — compact row, no dollar amount
function ApprovalItem({
  title,
  business,
  confidence,
}: {
  title: string;
  business: string;
  confidence: number;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 px-3 py-2.5 hover:bg-gray-50 rounded-lg transition-colors">
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium truncate">{title}</h4>
        <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
          <span className="text-xs text-gray-500">{business}</span>
          <span className="text-xs text-gray-300">·</span>
          <Badge variant="secondary" className="text-xs py-0">
            {confidence}% confidence
          </Badge>
        </div>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <Button size="sm" variant="ghost" className="h-7 text-blue-600 px-2">
          <CheckSquare className="w-3.5 h-3.5 sm:mr-1" />
          <span className="hidden sm:inline text-xs">Approve</span>
        </Button>
        <Button size="sm" variant="ghost" className="h-7 px-2">
          <Edit className="w-3.5 h-3.5 sm:mr-1" />
          <span className="hidden sm:inline text-xs">Edit</span>
        </Button>
        <Button size="sm" variant="ghost" className="h-7 text-red-600 px-2">
          <XSquare className="w-3.5 h-3.5 sm:mr-1" />
          <span className="hidden sm:inline text-xs">Reject</span>
        </Button>
      </div>
    </div>
  );
}

// Activity Item Component
function ActivityItem({
  action,
  target,
  time,
  status,
}: {
  action: string;
  target: string;
  time: string;
  status: "success" | "warning" | "error" | "info";
}) {
  const statusColors = {
    success: "bg-green-500",
    warning: "bg-amber-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  };

  return (
    <div className="flex gap-2.5 group">
      <div className="flex flex-col items-center">
        <div
          className={`w-1.5 h-1.5 rounded-full ${statusColors[status]} mt-1.5`}
        ></div>
        <div className="w-px h-full bg-gray-200 mt-1 group-last:hidden min-h-[12px]"></div>
      </div>
      <div className="pb-3">
        <p className="text-sm leading-snug">
          <span className="font-medium">{action}</span>{" "}
          <span className="text-gray-600">{target}</span>
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{time}</p>
      </div>
    </div>
  );
}

// Agent Health Card — compact
function AgentHealthCard({
  name,
  status,
  currentTask,
}: {
  name: string;
  status: "active" | "idle" | "error";
  currentTask: string;
}) {
  const statusConfig = {
    active: { color: "bg-green-500", text: "Active" },
    idle: { color: "bg-gray-400", text: "Idle" },
    error: { color: "bg-red-500", text: "Error" },
  };

  return (
    <div className="bg-white rounded-lg p-2.5 shadow-sm">
      <div className="flex items-center gap-1.5 mb-0.5">
        <div
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusConfig[status].color}`}
        ></div>
        <h4 className="text-xs font-semibold truncate">{name}</h4>
      </div>
      <p className="text-[11px] text-gray-600 truncate">{currentTask}</p>
      <span className="text-[10px] font-medium text-gray-500 mt-0.5 inline-block">
        {statusConfig[status].text}
      </span>
    </div>
  );
}

// Dashboard Business Health card — aligned with Businesses page (compact overview)
const businessStatusConfig = {
  healthy: { dot: "bg-green-500", color: "text-green-600" },
  warning: { dot: "bg-amber-500", color: "text-amber-600" },
  error: { dot: "bg-red-500", color: "text-red-600" },
};

const goalSummaryConfig = {
  on_track: { class: "text-green-600 bg-green-50" },
  at_risk: { class: "text-amber-600 bg-amber-50" },
  off_track: { class: "text-red-600 bg-red-50" },
};

function goalsSummaryLabel(goals: BusinessGoal[]): string {
  const onTrack = goals.filter((g) => g.status === "on_track").length;
  const offTrack = goals.some((g) => g.status === "off_track");
  const atRisk = goals.some((g) => g.status === "at_risk");
  if (offTrack) return `${onTrack}/${goals.length} on track`;
  if (atRisk) return `${onTrack}/${goals.length} on track · at risk`;
  return `${onTrack}/${goals.length} on track`;
}

function DashboardBusinessCard({ business }: { business: BusinessSummary }) {
  const statusCfg = businessStatusConfig[business.status];
  const goalLabel = goalsSummaryLabel(business.goals);
  const hasRisk = business.goals.some((g) => g.status === "at_risk" || g.status === "off_track");
  const goalClass = hasRisk ? goalSummaryConfig.at_risk.class : goalSummaryConfig.on_track.class;

  return (
    <Link
      to={`/businesses/${business.id}`}
      className="bg-white rounded-lg p-2.5 shadow-sm block hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-1"
    >
      <div className="flex items-center gap-1.5 mb-1.5">
        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${statusCfg.dot}`} />
        <h4 className="text-xs font-semibold text-gray-900 truncate flex-1">{business.name}</h4>
      </div>
      <div className="flex items-center gap-1.5 mb-2 flex-wrap">
        <span className={`text-[10px] font-medium ${statusCfg.color}`}>
          {business.status}
        </span>
        <span className="text-[10px] text-gray-400">·</span>
        <span className={`text-[10px] font-medium ${business.onTrack ? "text-green-600" : "text-amber-600"}`}>
          {business.onTrack ? "On track" : "Off track"}
        </span>
      </div>
      <div className="space-y-1 text-[11px]">
        <div className="flex justify-between">
          <span className="text-gray-500">Revenue</span>
          <span className="font-semibold tabular-nums text-gray-900">{business.revenueToday}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Success rate</span>
          <span className="font-medium text-gray-900">{business.automationSuccessRate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500 truncate mr-1">{business.summaryMetric.label}</span>
          <span className="font-medium text-gray-900 flex-shrink-0">{business.summaryMetric.value}</span>
        </div>
      </div>
      <div className="mt-2 pt-2 border-t border-gray-100">
        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${goalClass}`}>
          Goals: {goalLabel}
        </span>
      </div>
    </Link>
  );
}

export function MissionControl() {
  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Mission Control</h1>

      {/* KPI summary — single compact row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-4 sm:mb-6">
        <KPICard title="Spend Today" value="$124.32" icon={DollarSign} />
        <KPICard title="Active Runs" value="47" icon={Activity} />
        <KPICard title="Approvals Waiting" value="12" icon={CheckSquare} />
        <KPICard title="Errors Waiting" value="3" icon={XSquare} />
        <KPICard title="Token Usage" value="2.4M" icon={Zap} />
        <KPICard title="Automation Success Rate" value="94.2%" icon={Target} />
      </div>

      {/* Main Content Grid — fixed-height cards with internal scroll */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
        {/* Needs Human Review Queue */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col h-[320px]">
          <div className="flex-shrink-0 px-4 py-3 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Needs Human Review</h2>
              <Badge className="bg-blue-500 text-xs">12 items</Badge>
            </div>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-gray-100">
            <ApprovalItem
              title="Send proposal to Acme Corp"
              business="Tech Outbound"
              confidence={87}
            />
            <ApprovalItem
              title="Schedule demo with GlobalTech"
              business="SaaS Pipeline"
              confidence={92}
            />
            <ApprovalItem
              title="Follow up email to Enterprise Co"
              business="Enterprise Sales"
              confidence={76}
            />
            <ApprovalItem
              title="Pricing adjustment for MegaCorp"
              business="Tech Outbound"
              confidence={84}
            />
          </div>
          <div className="flex-shrink-0 py-2 px-3 border-t border-gray-100 bg-gray-50">
            <Button variant="ghost" size="sm" className="w-full text-blue-600 text-xs h-8">
              View All Approvals
            </Button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col h-[320px]">
          <div className="flex-shrink-0 px-4 py-3">
            <h2 className="text-base font-bold">Recent Activity</h2>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-4">
            <ActivityItem
              action="Agent completed"
              target="outreach to 12 leads in Tech Outbound"
              time="2 minutes ago"
              status="success"
            />
            <ActivityItem
              action="Approval required for"
              target="proposal to Acme Corp"
              time="5 minutes ago"
              status="warning"
            />
            <ActivityItem
              action="Error detected in"
              target="email delivery for Enterprise Pipeline"
              time="12 minutes ago"
              status="error"
            />
            <ActivityItem
              action="Pipeline updated"
              target="3 leads moved to Qualified stage"
              time="18 minutes ago"
              status="info"
            />
            <ActivityItem
              action="Agent started"
              target="research task for 8 companies"
              time="25 minutes ago"
              status="success"
            />
            <ActivityItem
              action="Revenue generated"
              target="$12,500 deal closed in SaaS Pipeline"
              time="1 hour ago"
              status="success"
            />
          </div>
        </div>
      </div>

      {/* Agent and Business Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {/* Agent Health */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col h-[320px]">
          <div className="flex-shrink-0 px-4 py-3">
            <h2 className="text-base font-bold">Agent Health</h2>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto px-3 pb-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <AgentHealthCard
              name="Lead Research Agent"
              status="active"
              currentTask="Researching 8 companies"
            />
            <AgentHealthCard
              name="Email Writer Agent"
              status="active"
              currentTask="Drafting 5 emails"
            />
            <AgentHealthCard
              name="Proposal Generator"
              status="idle"
              currentTask="Awaiting approval"
            />
            <AgentHealthCard
              name="Follow-up Agent"
              status="error"
              currentTask="Email delivery failed"
            />
            <AgentHealthCard
              name="Data Enrichment Agent"
              status="active"
              currentTask="Enriching 12 leads"
            />
            <AgentHealthCard
              name="Qualification Agent"
              status="active"
              currentTask="Scoring 15 prospects"
            />
          </div>
          </div>
        </div>

        {/* Business Health — aligned with Businesses page */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col h-[320px]">
          <div className="flex-shrink-0 px-4 py-3 flex items-center justify-between">
            <h2 className="text-base font-bold">Business Health</h2>
            <Link to="/businesses" className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto px-3 pb-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BUSINESSES.map((business) => (
                <DashboardBusinessCard key={business.id} business={business} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}