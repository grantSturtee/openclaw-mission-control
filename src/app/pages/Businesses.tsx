import { Link } from "react-router";
import {
  Building2,
  ChevronRight,
  Activity,
  TrendingUp,
  Target,
} from "lucide-react";
import { BUSINESSES } from "../data/businesses";
import type { BusinessSummary } from "../data/businesses";
import type { BusinessGoal } from "../data/businesses";

const statusConfig = {
  healthy: { color: "text-green-600", dot: "bg-green-500" },
  warning: { color: "text-amber-600", dot: "bg-amber-500" },
  error: { color: "text-red-600", dot: "bg-red-500" },
};

const goalStatusConfig = {
  on_track: { label: "On track", class: "text-green-600 bg-green-50" },
  at_risk: { label: "At risk", class: "text-amber-600 bg-amber-50" },
  off_track: { label: "Off track", class: "text-red-600 bg-red-50" },
};

function GoalSummary({ goals }: { goals: BusinessGoal[] }) {
  const onTrackCount = goals.filter((g) => g.status === "on_track").length;
  const offTrack = goals.some((g) => g.status === "off_track");
  const atRisk = goals.some((g) => g.status === "at_risk");
  const status = offTrack ? "off_track" : atRisk ? "at_risk" : "on_track";
  const config = goalStatusConfig[status];
  return (
    <div className="mt-3 pt-3 border-t border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Goals</span>
        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${config.class}`}>
          {onTrackCount}/{goals.length} {config.label}
        </span>
      </div>
      <div className="space-y-1.5">
        {goals.slice(0, 3).map((g) => (
          <div key={g.id} className="flex items-center justify-between gap-2 text-[11px]">
            <span className="text-gray-600 truncate">{g.label}</span>
            <span className="text-gray-900 font-medium tabular-nums flex-shrink-0">
              {g.current} / {g.target}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BusinessCard({ business }: { business: BusinessSummary }) {
  const config = statusConfig[business.status];

  return (
    <Link
      to={`/businesses/${business.id}`}
      className="bg-white rounded-lg shadow-sm flex flex-col overflow-hidden hover:shadow-md transition-shadow focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-1"
    >
      {/* Header: name, status, View business */}
      <div className="p-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-4 h-4 text-gray-600" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {business.name}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} />
                <span className={`text-xs font-medium ${config.color}`}>
                  {business.status.charAt(0).toUpperCase() + business.status.slice(1)}
                </span>
                {business.onTrack ? (
                  <span className="text-[10px] text-green-600 font-medium">On track</span>
                ) : (
                  <span className="text-[10px] text-amber-600 font-medium">Off track</span>
                )}
              </div>
            </div>
          </div>
          <span className="text-xs font-medium text-blue-600 flex items-center gap-0.5 flex-shrink-0">
            View business
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Primary metrics: revenue, active runs, success rate */}
      <div className="px-4 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-gray-500">
            <TrendingUp className="w-3.5 h-3.5 text-gray-400" />
            Revenue today
          </span>
          <span className="font-semibold text-gray-900 tabular-nums">{business.revenueToday}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-gray-500">
            <Activity className="w-3.5 h-3.5 text-gray-400" />
            Active runs
          </span>
          <span className="font-medium text-gray-900">{business.activeRuns}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-gray-500">
            <Target className="w-3.5 h-3.5 text-gray-400" />
            Automation success
          </span>
          <span className="font-medium text-gray-900">{business.automationSuccessRate}</span>
        </div>
      </div>

      {/* Business-specific metric */}
      <div className="px-4 mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[11px] text-gray-500">{business.summaryMetric.label}</span>
        <span className="text-xs font-semibold text-gray-900">{business.summaryMetric.value}</span>
      </div>

      {/* Goal tracking summary */}
      <div className="px-4 pb-4">
        <GoalSummary goals={business.goals} />
      </div>
    </Link>
  );
}

export function Businesses() {
  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Businesses</h1>
        <p className="text-sm text-gray-500">
          Monitor and operate your automated businesses
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {BUSINESSES.map((business) => (
          <BusinessCard key={business.id} business={business} />
        ))}
      </div>
    </div>
  );
}
