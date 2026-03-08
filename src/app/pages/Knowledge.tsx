import { BookOpen, FileText, Search, Plus, FolderOpen } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const knowledgeItems = [
  {
    id: 1,
    title: "Product Positioning Guide",
    category: "Sales Enablement",
    lastUpdated: "2 days ago",
    documents: 12,
  },
  {
    id: 2,
    title: "Competitor Analysis",
    category: "Market Research",
    lastUpdated: "1 week ago",
    documents: 8,
  },
  {
    id: 3,
    title: "Pricing Strategy",
    category: "Sales Enablement",
    lastUpdated: "3 days ago",
    documents: 5,
  },
  {
    id: 4,
    title: "Ideal Customer Profiles",
    category: "Targeting",
    lastUpdated: "1 day ago",
    documents: 15,
  },
  {
    id: 5,
    title: "Email Templates",
    category: "Content",
    lastUpdated: "5 hours ago",
    documents: 24,
  },
  {
    id: 6,
    title: "Case Studies",
    category: "Content",
    lastUpdated: "1 week ago",
    documents: 18,
  },
];

function KnowledgeCard({ item }: { item: (typeof knowledgeItems)[0] }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <FolderOpen className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-base font-bold mb-1">{item.title}</h3>
            <Badge variant="secondary" className="text-xs">
              {item.category}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-400" />
          <span className="text-gray-600">{item.documents} documents</span>
        </div>
        <span className="text-xs text-gray-500">{item.lastUpdated}</span>
      </div>
    </div>
  );
}

export function Knowledge() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Knowledge Base</h1>
        <p className="text-gray-600">
          Manage information and context used by your AI agents
        </p>
      </div>

      {/* Search and Actions */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search knowledge base..."
            className="pl-9 border-gray-200 bg-white"
          />
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600">
          <Plus className="w-4 h-4 mr-2" />
          Add Knowledge
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <FolderOpen className="w-4 h-4 text-blue-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">
              Total Collections
            </h3>
          </div>
          <p className="text-2xl font-bold">{knowledgeItems.length}</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
              <FileText className="w-4 h-4 text-green-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">
              Total Documents
            </h3>
          </div>
          <p className="text-2xl font-bold">82</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">
              Active Categories
            </h3>
          </div>
          <p className="text-2xl font-bold">4</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Search className="w-4 h-4 text-amber-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">Queries Today</h3>
          </div>
          <p className="text-2xl font-bold">247</p>
        </div>
      </div>

      {/* Knowledge Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {knowledgeItems.map((item) => (
          <KnowledgeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
