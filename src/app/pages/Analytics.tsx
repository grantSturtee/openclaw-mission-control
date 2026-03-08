import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Activity,
  Target,
  Zap,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const revenueData = [
  { date: "Mar 1", revenue: 8240 },
  { date: "Mar 2", revenue: 12100 },
  { date: "Mar 3", revenue: 15800 },
  { date: "Mar 4", revenue: 9500 },
  { date: "Mar 5", revenue: 18200 },
  { date: "Mar 6", revenue: 21400 },
  { date: "Mar 7", revenue: 16900 },
  { date: "Mar 8", revenue: 24500 },
];

const performanceData = [
  { name: "Tech Outbound", deals: 45, revenue: 145200 },
  { name: "SaaS Pipeline", deals: 32, revenue: 98500 },
  { name: "Enterprise", deals: 18, revenue: 425000 },
  { name: "SMB Outreach", deals: 67, revenue: 42400 },
  { name: "Partner Channel", deals: 12, revenue: 18200 },
];

const activityData = [
  { time: "00:00", active: 12 },
  { time: "04:00", active: 8 },
  { time: "08:00", active: 25 },
  { time: "12:00", active: 42 },
  { time: "16:00", active: 38 },
  { time: "20:00", active: 18 },
];

// Token & model usage mock data
const tokenUsageByAgent = [
  { agent: "Contract Agent", tokens: 892, model: "gpt-4o", spend: 0.89 },
  { agent: "Proposal Generator", tokens: 687, model: "gpt-4o", spend: 1.24 },
  { agent: "Email Writer Agent", tokens: 512, model: "gpt-4o-mini", spend: 0.18 },
  { agent: "Data Enrichment Agent", tokens: 421, model: "gpt-4o-mini", spend: 0.31 },
  { agent: "Qualification Agent", tokens: 356, model: "gpt-4o-mini", spend: 0.22 },
  { agent: "Lead Research Agent", tokens: 245, model: "gpt-4o", spend: 0.42 },
  { agent: "Follow-up Agent", tokens: 189, model: "gpt-4o-mini", spend: 0.08 },
  { agent: "Scheduling Agent", tokens: 145, model: "gpt-4o-mini", spend: 0.06 },
];

const tokenUsageByModel = [
  { model: "gpt-4o", tokens: 1824, spend: 2.55 },
  { model: "gpt-4o-mini", tokens: 1623, spend: 0.85 },
];

const spendTrendData = [
  { date: "Mar 1", spend: 18.2 },
  { date: "Mar 2", spend: 22.4 },
  { date: "Mar 3", spend: 19.8 },
  { date: "Mar 4", spend: 25.1 },
  { date: "Mar 5", spend: 24.6 },
  { date: "Mar 6", spend: 28.3 },
  { date: "Mar 7", spend: 3.42 },
];

function MetricCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  color = "blue",
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: any;
  color?: string;
}) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            colorClasses[color as keyof typeof colorClasses] || colorClasses.blue
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div
          className={`text-xs font-medium px-2 py-1 rounded ${
            trend === "up"
              ? "bg-green-50 text-green-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          {change}
        </div>
      </div>
      <h3 className="text-2xl font-bold mb-1">{value}</h3>
      <p className="text-sm text-gray-600">{title}</p>
    </div>
  );
}

export function Analytics() {
  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Analytics</h1>
        <p className="text-sm text-gray-500">
          Performance, revenue, and AI operations metrics
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Revenue (7 days)"
          value="$126.7K"
          change="+15.3%"
          trend="up"
          icon={DollarSign}
          color="green"
        />
        <MetricCard
          title="Total Deals Closed"
          value="174"
          change="+12.1%"
          trend="up"
          icon={Target}
          color="blue"
        />
        <MetricCard
          title="Active Automations"
          value="65"
          change="+8.4%"
          trend="up"
          icon={Activity}
          color="purple"
        />
        <MetricCard
          title="Token Usage (Today)"
          value="2.4M"
          change="+5.2%"
          trend="up"
          icon={Zap}
          color="amber"
        />
      </div>

      {/* Token & model usage */}
      <div className="mb-8">
        <h2 className="text-lg font-bold mb-4">Token & model usage</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold mb-3">Spend trend (last 7 days)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={spendTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#999" />
                <YAxis tick={{ fontSize: 11 }} stroke="#999" tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, "Spend"]}
                />
                <Area type="monotone" dataKey="spend" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.2} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold mb-3">Token usage by model</h3>
            <div className="space-y-2">
              {tokenUsageByModel.map((row) => (
                <div key={row.model} className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900">{row.model}</span>
                  <span className="text-gray-600 tabular-nums">{row.tokens}K tokens</span>
                  <span className="font-semibold text-gray-900 tabular-nums">${row.spend.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold mb-3">Token usage by agent</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={tokenUsageByAgent} layout="vertical" margin={{ left: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 10 }} stroke="#999" />
                <YAxis type="category" dataKey="agent" tick={{ fontSize: 10 }} stroke="#999" width={75} />
                <Tooltip
                  contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "11px" }}
                  formatter={(value: number, _name: string, props: { payload: { agent: string; model: string } }) => [
                    `${value}K tokens · ${props.payload.model}`,
                    props.payload.agent,
                  ]}
                />
                <Bar dataKey="tokens" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-semibold mb-3">Spend by agent (today)</h3>
            <div className="space-y-2 max-h-[220px] overflow-y-auto">
              {tokenUsageByAgent.map((row) => (
                <div key={row.agent} className="flex items-center justify-between text-xs py-1.5 border-b border-gray-50 last:border-0">
                  <span className="text-gray-900 truncate">{row.agent}</span>
                  <span className="text-gray-500 flex-shrink-0 ml-2">{row.model}</span>
                  <span className="font-medium tabular-nums flex-shrink-0">${row.spend.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Trend */}
      <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
        <h2 className="text-lg font-bold mb-6">Revenue Trend (Last 7 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#999" />
            <YAxis tick={{ fontSize: 12 }} stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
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

      {/* Performance by Business */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-6">Deals by Business</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#999" />
              <YAxis tick={{ fontSize: 12 }} stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="deals" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-6">Revenue by Business</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#999" />
              <YAxis tick={{ fontSize: 12 }} stroke="#999" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="revenue" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Trend */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-6">Agent Activity (Today)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={activityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="#999" />
            <YAxis tick={{ fontSize: 12 }} stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="active"
              stroke="#8B5CF6"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
