import { useState } from "react";
import { Kanban, List, Table, Building2, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

const pipelineData = {
  Leads: [
    {
      id: 1,
      company: "Acme Corp",
      confidence: 87,
      value: "$45,000",
      lastActivity: "2 hours ago",
    },
    {
      id: 2,
      company: "TechStart Inc",
      confidence: 72,
      value: "$12,500",
      lastActivity: "5 hours ago",
    },
    {
      id: 3,
      company: "Global Systems",
      confidence: 65,
      value: "$8,200",
      lastActivity: "1 day ago",
    },
  ],
  Qualified: [
    {
      id: 4,
      company: "Enterprise Co",
      confidence: 92,
      value: "$125,000",
      lastActivity: "1 hour ago",
    },
    {
      id: 5,
      company: "DataFlow Labs",
      confidence: 88,
      value: "$32,000",
      lastActivity: "3 hours ago",
    },
  ],
  "Outreach Running": [
    {
      id: 6,
      company: "MegaCorp",
      confidence: 84,
      value: "$75,000",
      lastActivity: "30 minutes ago",
    },
    {
      id: 7,
      company: "Innovation Hub",
      confidence: 79,
      value: "$18,500",
      lastActivity: "2 hours ago",
    },
    {
      id: 8,
      company: "CloudScale",
      confidence: 91,
      value: "$42,000",
      lastActivity: "4 hours ago",
    },
  ],
  Interested: [
    {
      id: 9,
      company: "StartupXYZ",
      confidence: 95,
      value: "$22,000",
      lastActivity: "1 hour ago",
    },
  ],
  "Proposal Sent": [
    {
      id: 10,
      company: "BigTech Solutions",
      confidence: 89,
      value: "$95,000",
      lastActivity: "6 hours ago",
    },
    {
      id: 11,
      company: "Scale Ventures",
      confidence: 86,
      value: "$28,500",
      lastActivity: "1 day ago",
    },
  ],
  "Closed Won": [
    {
      id: 12,
      company: "GlobalTech",
      confidence: 100,
      value: "$12,500",
      lastActivity: "Today",
    },
  ],
};

function KanbanCard({
  card,
}: {
  card: {
    company: string;
    confidence: number;
    value: string;
    lastActivity: string;
  };
}) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer mb-3">
      <h4 className="font-bold text-sm mb-3">{card.company}</h4>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Confidence</span>
          <Badge variant="secondary" className="text-xs">
            {card.confidence}%
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Value</span>
          <span className="text-xs font-bold text-green-600">{card.value}</span>
        </div>
        <div className="pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-500">{card.lastActivity}</span>
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({
  title,
  cards,
  count,
}: {
  title: string;
  cards: any[];
  count: number;
}) {
  const totalValue = cards.reduce((sum, card) => {
    const value = parseFloat(card.value.replace(/[$,]/g, ""));
    return sum + value;
  }, 0);

  return (
    <div className="flex-shrink-0 w-80">
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-sm mb-1">{title}</h3>
            <p className="text-xs text-gray-600">
              ${(totalValue / 1000).toFixed(1)}k • {count} deals
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {count}
          </Badge>
        </div>
        <div className="space-y-0">
          {cards.map((card) => (
            <KanbanCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Pipelines() {
  const [view, setView] = useState<"kanban" | "list" | "table">("kanban");

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-8 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Tech Outbound Pipeline</h1>
            <p className="text-gray-600">
              B2B SaaS outbound sales automation
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg px-4 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium">12 Active Runs</span>
              </div>
            </div>
            <div className="bg-white rounded-lg px-4 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm font-bold text-green-600">
                  $45,200
                </span>
                <span className="text-xs text-gray-600">today</span>
              </div>
            </div>
          </div>
        </div>

        {/* View Selector */}
        <div className="flex items-center gap-3">
          <Tabs value={view} onValueChange={(v) => setView(v as any)}>
            <TabsList>
              <TabsTrigger value="kanban" className="flex items-center gap-2">
                <Kanban className="w-4 h-4" />
                Kanban
              </TabsTrigger>
              <TabsTrigger value="list" className="flex items-center gap-2">
                <List className="w-4 h-4" />
                List
              </TabsTrigger>
              <TabsTrigger value="table" className="flex items-center gap-2">
                <Table className="w-4 h-4" />
                Table
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Kanban View */}
      {view === "kanban" && (
        <div className="flex-1 overflow-x-auto px-8 pb-8">
          <div className="flex gap-4 min-w-max">
            {Object.entries(pipelineData).map(([stage, cards]) => (
              <KanbanColumn
                key={stage}
                title={stage}
                cards={cards}
                count={cards.length}
              />
            ))}
          </div>
        </div>
      )}

      {/* List View */}
      {view === "list" && (
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <div className="bg-white rounded-lg shadow-sm">
            {Object.entries(pipelineData).map(([stage, cards]) => (
              <div key={stage} className="border-b border-gray-100 last:border-0">
                <div className="p-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm">{stage}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {cards.length}
                    </Badge>
                  </div>
                </div>
                <div className="divide-y divide-gray-100">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-sm mb-2">
                            {card.company}
                          </h4>
                          <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="text-xs">
                              {card.confidence}% confidence
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {card.lastActivity}
                            </span>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-green-600">
                          {card.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Table View */}
      {view === "table" && (
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left text-xs font-bold text-gray-600 px-6 py-4">
                    Company
                  </th>
                  <th className="text-left text-xs font-bold text-gray-600 px-6 py-4">
                    Stage
                  </th>
                  <th className="text-left text-xs font-bold text-gray-600 px-6 py-4">
                    Confidence
                  </th>
                  <th className="text-left text-xs font-bold text-gray-600 px-6 py-4">
                    Value
                  </th>
                  <th className="text-left text-xs font-bold text-gray-600 px-6 py-4">
                    Last Activity
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {Object.entries(pipelineData).flatMap(([stage, cards]) =>
                  cards.map((card) => (
                    <tr
                      key={card.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <span className="font-bold text-sm">{card.company}</span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="secondary" className="text-xs">
                          {stage}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm">{card.confidence}%</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-green-600">
                          {card.value}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">
                          {card.lastActivity}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
