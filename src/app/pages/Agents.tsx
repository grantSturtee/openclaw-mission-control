import { Bot, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";

const agents = [
  {
    id: 1,
    name: "Lead Research Agent",
    status: "active",
    currentTask: "Researching 8 companies",
    tasksCompleted: 156,
    tasksToday: 24,
    successRate: 94,
    avgTaskTime: "3.2 min",
    tokenUsage: "245K",
    currentModel: "gpt-4o",
    spendEstimate: "$0.42",
    lastActivity: "2 min ago",
  },
  {
    id: 2,
    name: "Email Writer Agent",
    status: "active",
    currentTask: "Drafting 5 personalized emails",
    tasksCompleted: 432,
    tasksToday: 67,
    successRate: 96,
    avgTaskTime: "1.8 min",
    tokenUsage: "512K",
    currentModel: "gpt-4o-mini",
    spendEstimate: "$0.18",
    lastActivity: "1 min ago",
  },
  {
    id: 3,
    name: "Proposal Generator",
    status: "idle",
    currentTask: "Awaiting approval",
    tasksCompleted: 89,
    tasksToday: 5,
    successRate: 92,
    avgTaskTime: "8.5 min",
    tokenUsage: "687K",
    currentModel: "gpt-4o",
    spendEstimate: "$1.24",
    lastActivity: "45 min ago",
  },
  {
    id: 4,
    name: "Follow-up Agent",
    status: "error",
    currentTask: "Email delivery failed",
    tasksCompleted: 278,
    tasksToday: 12,
    successRate: 88,
    avgTaskTime: "2.1 min",
    tokenUsage: "189K",
    currentModel: "gpt-4o-mini",
    spendEstimate: "$0.08",
    lastActivity: "12 min ago",
  },
  {
    id: 5,
    name: "Data Enrichment Agent",
    status: "active",
    currentTask: "Enriching 12 lead profiles",
    tasksCompleted: 534,
    tasksToday: 89,
    successRate: 98,
    avgTaskTime: "4.7 min",
    tokenUsage: "421K",
    currentModel: "gpt-4o-mini",
    spendEstimate: "$0.31",
    lastActivity: "30 sec ago",
  },
  {
    id: 6,
    name: "Qualification Agent",
    status: "active",
    currentTask: "Scoring 15 prospects",
    tasksCompleted: 612,
    tasksToday: 102,
    successRate: 95,
    avgTaskTime: "2.9 min",
    tokenUsage: "356K",
    currentModel: "gpt-4o-mini",
    spendEstimate: "$0.22",
    lastActivity: "4 min ago",
  },
  {
    id: 7,
    name: "Scheduling Agent",
    status: "active",
    currentTask: "Finding optimal meeting times",
    tasksCompleted: 201,
    tasksToday: 34,
    successRate: 91,
    avgTaskTime: "1.5 min",
    tokenUsage: "145K",
    currentModel: "gpt-4o-mini",
    spendEstimate: "$0.06",
    lastActivity: "8 min ago",
  },
  {
    id: 8,
    name: "Contract Agent",
    status: "idle",
    currentTask: "No active tasks",
    tasksCompleted: 45,
    tasksToday: 2,
    successRate: 97,
    avgTaskTime: "12.3 min",
    tokenUsage: "892K",
    currentModel: "gpt-4o",
    spendEstimate: "$0.89",
    lastActivity: "2 hrs ago",
  },
];

function AgentCard({ agent }: { agent: (typeof agents)[0] }) {
  const statusConfig = {
    active: {
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
      icon: CheckCircle2,
    },
    idle: {
      color: "text-gray-600",
      bg: "bg-gray-50",
      border: "border-gray-200",
      icon: Clock,
    },
    error: {
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
      icon: XCircle,
    },
  };

  const config =
    statusConfig[agent.status as keyof typeof statusConfig] || statusConfig.idle;
  const StatusIcon = config.icon;

  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-gray-600" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold truncate">{agent.name}</h3>
            <p className="text-xs text-gray-500 truncate">{agent.currentTask}</p>
          </div>
        </div>
        <StatusIcon className={`w-4 h-4 flex-shrink-0 ${config.color}`} />
      </div>
      <div className="mb-3">
        <Badge variant="outline" className={`text-[10px] ${config.border} ${config.color} ${config.bg}`}>
          {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
        </Badge>
      </div>
      {/* Model & token / spend */}
      <div className="space-y-1.5 text-[11px] border-t border-gray-100 pt-3">
        <div className="flex justify-between items-center gap-2">
          <span className="text-gray-500">Model</span>
          <span className="font-medium font-mono text-xs bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded truncate" title={agent.currentModel}>
            {agent.currentModel}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Tokens today</span>
          <span className="font-medium tabular-nums">{agent.tokenUsage}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Spend (est.)</span>
          <span className="font-medium tabular-nums">{agent.spendEstimate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Last activity</span>
          <span className="text-gray-600">{agent.lastActivity}</span>
        </div>
      </div>
      <div className="mt-2 pt-2 border-t border-gray-100 space-y-1 text-[11px]">
        <div className="flex justify-between">
          <span className="text-gray-500">Tasks today</span>
          <span className="font-medium">{agent.tasksToday}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-500">Success rate</span>
          <div className="flex items-center gap-1.5">
            <Progress value={agent.successRate} className="h-1 w-12 bg-gray-100" />
            <span className="font-medium">{agent.successRate}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function parseSpend(s: string): number {
  return parseFloat(s.replace("$", "")) || 0;
}

export function Agents() {
  const activeCount = agents.filter((a) => a.status === "active").length;
  const totalSpendToday = agents.reduce((sum, a) => sum + parseSpend(a.spendEstimate), 0).toFixed(2);
  const totalTokens = agents.reduce((sum, a) => {
    const k = parseInt(a.tokenUsage.replace("K", ""), 10) || 0;
    return sum + k;
  }, 0);

  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Agents</h1>
        <p className="text-sm text-gray-500">
          Monitor agents, models, and token usage
        </p>
      </div>

      {/* AI ops summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <div className="bg-white rounded-lg shadow-sm p-3">
          <p className="text-[11px] text-gray-500 uppercase tracking-wide">Agents</p>
          <p className="text-lg font-semibold mt-0.5">{agents.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3">
          <p className="text-[11px] text-gray-500 uppercase tracking-wide">Active now</p>
          <p className="text-lg font-semibold text-green-600 mt-0.5">{activeCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3">
          <p className="text-[11px] text-gray-500 uppercase tracking-wide">Total spend today</p>
          <p className="text-lg font-semibold tabular-nums mt-0.5">${totalSpendToday}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-3">
          <p className="text-[11px] text-gray-500 uppercase tracking-wide">Tokens today</p>
          <p className="text-lg font-semibold tabular-nums mt-0.5">{totalTokens}K</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}
