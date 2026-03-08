import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { getBusinessById } from "../data/businesses";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const goalStatusStyle = {
  on_track: "text-green-600 bg-green-50",
  at_risk: "text-amber-600 bg-amber-50",
  off_track: "text-red-600 bg-red-50",
};

function OverviewTab({ business }: { business: ReturnType<typeof getBusinessById> }) {
  if (!business) return null;
  return (
    <div className="space-y-2.5">
      {/* Health + on track — prominent */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <div
            className={`w-2 h-2 rounded-full ${
              business.status === "healthy" ? "bg-green-500" : business.status === "warning" ? "bg-amber-500" : "bg-red-500"
            }`}
          />
          <span className="text-xs font-medium text-gray-700 capitalize">{business.status}</span>
        </div>
        <span className="text-gray-300">·</span>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            business.onTrack ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"
          }`}
        >
          {business.onTrack ? "On track" : "Off track"}
        </span>
      </div>

      {/* KPIs — tight grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Revenue</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5 tabular-nums">{business.revenueToday}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Active runs</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{business.activeRuns}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Success rate</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{business.automationSuccessRate}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide truncate">{business.summaryMetric.label}</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{business.summaryMetric.value}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Approvals</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{business.approvalsWaiting}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Errors</p>
          <p className="text-sm font-semibold text-gray-900 mt-0.5">{business.errorsWaiting}</p>
        </div>
      </div>

      {/* Goals — scannable table-like */}
      <div className="bg-white rounded-lg shadow-sm p-2.5">
        <h3 className="text-xs font-semibold text-gray-700 mb-1.5">Goals</h3>
        <div className="space-y-1.5">
          {business.goals.map((g) => (
            <div key={g.id} className="flex items-center gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-gray-900 truncate">{g.label}</span>
                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded flex-shrink-0 ${goalStatusStyle[g.status]}`}>
                    {g.status === "on_track" ? "On track" : g.status === "at_risk" ? "At risk" : "Off track"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-500 mt-0.5">
                  <span>{g.current} / {g.target}</span>
                  <span className="tabular-nums">{g.progressPercent}%</span>
                </div>
              </div>
              <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden flex-shrink-0">
                <div
                  className={`h-full rounded-full ${
                    g.status === "on_track" ? "bg-green-500" : g.status === "at_risk" ? "bg-amber-500" : "bg-red-500"
                  }`}
                  style={{ width: `${Math.min(100, g.progressPercent)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col h-[240px]">
          <div className="flex-shrink-0 px-3 py-1.5 border-b border-gray-100">
            <h3 className="text-xs font-semibold">Recent activity</h3>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-gray-100">
            {business.activity.map((a, i) => (
              <div key={i} className="px-3 py-1.5">
                <p className="text-xs">
                  <span className="font-medium text-gray-900">{a.action}</span>{" "}
                  <span className="text-gray-600">{a.target}</span>
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">{a.time}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <h3 className="text-xs font-semibold text-gray-700 mb-1.5">Health summary</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <div
              className={`w-1.5 h-1.5 rounded-full ${
                business.status === "healthy" ? "bg-green-500" : business.status === "warning" ? "bg-amber-500" : "bg-red-500"
              }`}
            />
            <span className="text-xs font-medium capitalize">{business.status}</span>
            <Badge variant="secondary" className="text-[10px]">
              {business.automationSuccessRate} success
            </Badge>
          </div>
          <p className="text-[11px] text-gray-500 mt-1.5">
            {business.summaryMetric.label}: {business.summaryMetric.value}
          </p>
        </div>
      </div>
    </div>
  );
}

function PipelineTab({ business }: { business: ReturnType<typeof getBusinessById> }) {
  if (!business) return null;
  return (
    <div className="overflow-x-auto pb-1">
      <div className="flex gap-3 min-w-max">
        {business.pipelineStages.map((stage) => (
          <div
            key={stage.id}
            className="w-[176px] flex-shrink-0 flex flex-col rounded-lg border border-gray-100 bg-gray-50/50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-gray-100 bg-white/80">
              <h4 className="text-[11px] font-semibold text-gray-800 truncate">{stage.name}</h4>
              <span className="text-[10px] font-medium text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded tabular-nums flex-shrink-0">
                {stage.count}
              </span>
            </div>
            <div className="p-1.5 space-y-1.5 overflow-y-auto max-h-[320px]">
              {stage.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-md shadow-sm p-2 border border-gray-100"
                >
                  <p className="text-[11px] font-medium text-gray-900 truncate leading-tight">{item.title}</p>
                  {item.sublabel && (
                    <p className="text-[10px] text-gray-500 truncate mt-0.5 leading-tight">{item.sublabel}</p>
                  )}
                  <div className="flex items-center gap-1 mt-1 flex-wrap">
                    {item.confidence != null && (
                      <span className="text-[10px] text-gray-400 tabular-nums">{item.confidence}%</span>
                    )}
                    {item.priority && (
                      <span
                        className={`text-[10px] font-medium px-1 py-0.5 rounded ${
                          item.priority === "high" ? "bg-amber-50 text-amber-700" : item.priority === "medium" ? "bg-gray-100 text-gray-600" : "text-gray-400"
                        }`}
                      >
                        {item.priority}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const urgencyClass = {
  low: "text-gray-500",
  medium: "text-amber-600",
  high: "text-orange-600 font-medium",
};

function ApprovalsTab({ business }: { business: ReturnType<typeof getBusinessById> }) {
  if (!business) return null;
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden divide-y divide-gray-100">
      {business.approvals.length === 0 ? (
        <div className="py-8 text-center text-xs text-gray-500">No items needing approval</div>
      ) : (
        business.approvals.map((a, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 px-3 py-2.5 hover:bg-gray-50"
          >
            <div className="flex-1 min-w-0 order-1">
              <p className="text-sm font-semibold text-gray-900 leading-tight">{a.title}</p>
              {a.summary && (
                <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">{a.summary}</p>
              )}
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-[10px] text-gray-400 tabular-nums">{a.confidence}%</span>
                {a.urgency && (
                  <span className={`text-[10px] font-medium uppercase ${urgencyClass[a.urgency]}`}>
                    {a.urgency}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-0.5 flex-shrink-0 order-2 sm:order-2">
              <Button size="sm" variant="ghost" className="h-6 text-blue-600 text-[11px] px-2">
                Approve
              </Button>
              <Button size="sm" variant="ghost" className="h-6 text-[11px] px-2">
                Edit
              </Button>
              <Button size="sm" variant="ghost" className="h-6 text-red-600 text-[11px] px-2">
                Reject
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const eventTypeLabel = {
  success: "Done",
  warning: "Review",
  error: "Error",
  info: "Info",
};

function ActivityTab({ business }: { business: ReturnType<typeof getBusinessById> }) {
  if (!business) return null;
  const statusColors = {
    success: "bg-green-500",
    warning: "bg-amber-500",
    error: "bg-red-500",
    info: "bg-blue-500",
  };
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="divide-y divide-gray-100">
        {business.activity.map((a, i) => (
          <div key={i} className="flex gap-2.5 px-3 py-2">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className={`w-1.5 h-1.5 rounded-full ${statusColors[a.status]}`} />
              {i < business.activity.length - 1 && (
                <div className="w-px flex-1 min-h-[6px] bg-gray-200 mt-0.5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 leading-snug">
                {a.action} {a.target}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">
                  {eventTypeLabel[a.status]}
                </span>
                <span className="text-[10px] text-gray-400">{a.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsTab({ business }: { business: ReturnType<typeof getBusinessById> }) {
  if (!business) return null;
  return (
    <div className="space-y-2.5">
      {/* Business KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Revenue today</p>
          <p className="text-base font-semibold text-gray-900 mt-0.5 tabular-nums">{business.revenueToday}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Active runs</p>
          <p className="text-base font-semibold text-gray-900 mt-0.5">{business.activeRuns}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide">Automation success</p>
          <p className="text-base font-semibold text-gray-900 mt-0.5">{business.automationSuccessRate}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-2.5">
          <p className="text-[10px] text-gray-500 uppercase tracking-wide truncate">{business.summaryMetric.label}</p>
          <p className="text-base font-semibold text-gray-900 mt-0.5">{business.summaryMetric.value}</p>
        </div>
      </div>

      {/* Revenue trend */}
      <div className="bg-white rounded-lg shadow-sm p-2.5">
        <h3 className="text-xs font-semibold text-gray-700 mb-2">Revenue (last 7 days)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={business.revenueChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#999" />
            <YAxis tick={{ fontSize: 10 }} stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                fontSize: "11px",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary metric context */}
      <div className="bg-white rounded-lg shadow-sm p-2.5">
        <h3 className="text-xs font-semibold text-gray-700 mb-1.5">Key metric</h3>
        <p className="text-xs text-gray-600">
          <span className="font-medium text-gray-900">{business.summaryMetric.label}</span> — {business.summaryMetric.value}
        </p>
      </div>
    </div>
  );
}

export function BusinessDetail() {
  const { businessId } = useParams<{ businessId: string }>();
  const business = businessId ? getBusinessById(businessId) : undefined;

  if (!business) {
    return (
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
        <Link to="/businesses">
          <Button variant="ghost" size="sm" className="gap-1.5 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to businesses
          </Button>
        </Link>
        <p className="text-sm text-gray-500">Business not found.</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-5 max-w-[1600px] mx-auto">
      <div className="flex items-center gap-3 mb-3">
        <Link to="/businesses">
          <Button variant="ghost" size="sm" className="gap-1.5">
            <ArrowLeft className="w-4 h-4" />
            Businesses
          </Button>
        </Link>
        <span className="text-gray-300">/</span>
        <h1 className="text-xl font-bold text-gray-900">{business.name}</h1>
        <Badge
          variant="secondary"
          className={
            business.status === "healthy"
              ? "bg-green-50 text-green-700"
              : business.status === "warning"
                ? "bg-amber-50 text-amber-700"
                : "bg-red-50 text-red-700"
          }
        >
          {business.status}
        </Badge>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-gray-100 rounded-lg p-1 gap-0.5 h-auto flex-wrap">
          <TabsTrigger
            value="overview"
            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm px-3 py-1.5 text-xs font-medium"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="pipeline"
            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm px-3 py-1.5 text-xs font-medium"
          >
            Pipeline
          </TabsTrigger>
          <TabsTrigger
            value="approvals"
            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm px-3 py-1.5 text-xs font-medium"
          >
            Approvals
          </TabsTrigger>
          <TabsTrigger
            value="activity"
            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm px-3 py-1.5 text-xs font-medium"
          >
            Activity
          </TabsTrigger>
          <TabsTrigger
            value="analytics"
            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm px-3 py-1.5 text-xs font-medium"
          >
            Analytics
          </TabsTrigger>
        </TabsList>

        <div className="mt-3">
          <TabsContent value="overview">
            <OverviewTab business={business} />
          </TabsContent>
          <TabsContent value="pipeline">
            <PipelineTab business={business} />
          </TabsContent>
          <TabsContent value="approvals">
            <ApprovalsTab business={business} />
          </TabsContent>
          <TabsContent value="activity">
            <ActivityTab business={business} />
          </TabsContent>
          <TabsContent value="analytics">
            <AnalyticsTab business={business} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
