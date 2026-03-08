import { useState } from "react";
import {
  CheckSquare,
  Edit,
  XSquare,
  ChevronRight,
  AlertCircle,
  Eye,
  RotateCw,
  X,
  ArrowUpCircle,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../components/ui/sheet";
import {
  INBOX_ITEMS,
  INBOX_CATEGORIES,
  getInboxItemsByType,
} from "../data/inbox";
import type { InboxItem, InboxItemType } from "../data/inbox";

const typeConfig: Record<
  InboxItemType,
  { label: string; class: string; icon: typeof CheckSquare }
> = {
  approval: {
    label: "Approval",
    class: "bg-blue-50 text-blue-700",
    icon: CheckSquare,
  },
  error: {
    label: "Error",
    class: "bg-red-50 text-red-700",
    icon: AlertCircle,
  },
  needs_review: {
    label: "Needs Review",
    class: "bg-amber-50 text-amber-700",
    icon: Eye,
  },
  notification: {
    label: "Notification",
    class: "bg-gray-100 text-gray-700",
    icon: ChevronRight,
  },
};

const urgencyConfig = {
  low: "text-gray-500",
  medium: "text-amber-600",
  high: "text-orange-600",
  critical: "text-red-600 font-medium",
};

function ActionButton({
  action,
  onClick,
}: {
  action: InboxItem["availableActions"][number];
  onClick: () => void;
}) {
  const config: Record<string, { label: string; icon: typeof CheckSquare; class: string }> = {
    approve: { label: "Approve", icon: CheckSquare, class: "text-blue-600" },
    edit: { label: "Edit", icon: Edit, class: "" },
    reject: { label: "Reject", icon: XSquare, class: "text-red-600" },
    review: { label: "Review", icon: Eye, class: "text-amber-600" },
    retry: { label: "Retry", icon: RotateCw, class: "text-blue-600" },
    dismiss: { label: "Dismiss", icon: X, class: "text-gray-500" },
    escalate: { label: "Escalate", icon: ArrowUpCircle, class: "text-amber-600" },
  };
  const c = config[action];
  if (!c) return null;
  const Icon = c.icon;
  return (
    <Button
      size="sm"
      variant="ghost"
      className={`h-7 text-xs px-2 ${c.class}`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Icon className="w-3.5 h-3.5 mr-1" />
      {c.label}
    </Button>
  );
}

function InboxRow({
  item,
  onClick,
}: {
  item: InboxItem;
  onClick: () => void;
}) {
  const type = typeConfig[item.type];
  const TypeIcon = type.icon;
  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 last:border-0"
      onClick={onClick}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <Badge className={`text-[10px] ${type.class}`}>
            {type.label}
          </Badge>
          <span className="text-[11px] text-gray-500">{item.business}</span>
          {item.urgency !== "low" && (
            <span className={`text-[11px] ${urgencyConfig[item.urgency]}`}>
              {item.urgency}
            </span>
          )}
        </div>
        <h3 className="text-sm font-medium text-gray-900 truncate">{item.title}</h3>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{item.summary}</p>
        {item.confidence != null && (
          <span className="text-[11px] text-gray-400 mt-1 inline-block">
            {item.confidence}% confidence
          </span>
        )}
      </div>
      <div className="flex items-center gap-1 flex-shrink-0 flex-wrap">
        {item.availableActions.map((action) => (
          <ActionButton
            key={action}
            action={action}
            onClick={() => {}}
          />
        ))}
      </div>
    </div>
  );
}

export function Inbox() {
  const [category, setCategory] = useState<InboxItemType | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const items =
    category === "all"
      ? INBOX_ITEMS
      : getInboxItemsByType(category);
  const selectedItem = INBOX_ITEMS.find((i) => i.id === selectedId);

  return (
    <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-1">Inbox</h1>
        <p className="text-sm text-gray-500">
          Items that require human interaction
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <button
          onClick={() => setCategory("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            category === "all"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All ({INBOX_ITEMS.length})
        </button>
        {INBOX_CATEGORIES.map((c) => {
          const count = getInboxItemsByType(c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                category === c.id
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {c.label} ({count})
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">
            {category === "all" ? "All items" : INBOX_CATEGORIES.find((c) => c.id === category)?.label}
          </h2>
        </div>
        {items.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">
            No items in this category
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <InboxRow
                key={item.id}
                item={item}
                onClick={() => setSelectedId(item.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Detail sheet */}
      <Sheet open={selectedId != null} onOpenChange={() => setSelectedId(null)}>
        <SheetContent className="w-full sm:max-w-xl">
          {selectedItem && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge className={typeConfig[selectedItem.type].class}>
                    {typeConfig[selectedItem.type].label}
                  </Badge>
                  <span className="text-xs text-gray-500">{selectedItem.business}</span>
                  <span className={`text-xs ${urgencyConfig[selectedItem.urgency]}`}>
                    {selectedItem.urgency}
                  </span>
                </div>
                <SheetTitle className="text-lg font-bold mt-2">
                  {selectedItem.title}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1">Why attention is needed</h3>
                  <p className="text-sm text-gray-700">{selectedItem.summary}</p>
                </div>
                {selectedItem.confidence != null && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Confidence</p>
                    <Badge variant="secondary">{selectedItem.confidence}%</Badge>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-500 mb-2">Actions</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.availableActions.map((action) => (
                      <ActionButton
                        key={action}
                        action={action}
                        onClick={() => {}}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
