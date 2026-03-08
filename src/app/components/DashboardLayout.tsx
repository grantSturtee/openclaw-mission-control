import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Inbox,
  Building2,
  Bot,
  BarChart3,
  MessageCircle,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { Button } from "./ui/button";

const mainNavItems = [
  { icon: LayoutDashboard, label: "Mission Control", path: "/" },
  { icon: Inbox, label: "Inbox", path: "/inbox" },
  { icon: Building2, label: "Businesses", path: "/businesses" },
  { icon: Bot, label: "Agents", path: "/agents" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
  { icon: MessageCircle, label: "Chat", path: "/chat" },
];
const settingsNavItem = { icon: Settings, label: "Settings", path: "/settings" };

export function DashboardLayout() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-white">
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col transition-all duration-300 ease-in-out shadow-sm"
        style={{ width: sidebarExpanded ? "240px" : "64px" }}
        onMouseEnter={() => setSidebarExpanded(true)}
        onMouseLeave={() => setSidebarExpanded(false)}
      >
        {/* Logo */}
        <div className="flex h-14 items-center px-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            {sidebarExpanded && (
              <span className="text-sm font-bold whitespace-nowrap">
                Steno Mission Control
              </span>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-3 overflow-y-auto flex flex-col">
          <div className="flex-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : item.path === "/businesses"
                    ? location.pathname === "/businesses" || location.pathname.startsWith("/businesses/")
                    : location.pathname === item.path;

              return (
                <Link key={item.path} to={item.path}>
                  <div
                    className={`flex items-center gap-3 mx-2 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarExpanded && (
                      <span className="text-sm font-medium whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="border-t border-gray-100 pt-2 mt-auto">
            <Link to={settingsNavItem.path}>
              <div
                className={`flex items-center gap-3 mx-2 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === settingsNavItem.path
                    ? "bg-gray-100 text-gray-600"
                    : "text-gray-500 hover:bg-gray-50"
                }`}
              >
                <Settings className="w-4 h-4 flex-shrink-0 opacity-80" />
                {sidebarExpanded && (
                  <span className="text-xs font-medium whitespace-nowrap">
                    {settingsNavItem.label}
                  </span>
                )}
              </div>
            </Link>
          </div>
        </nav>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileMenuOpen(false)}>
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-lg" onClick={(e) => e.stopPropagation()}>
            {/* Logo */}
            <div className="flex h-14 items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                  <LayoutDashboard className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-bold">Steno</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Navigation */}
            <nav className="py-4">
              {mainNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
                    <div
                      className={`flex items-center gap-3 mx-2 px-3 py-2 rounded-lg transition-colors ${
                        isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
              <div className="border-t border-gray-100 mt-2 pt-2">
                <Link to={settingsNavItem.path} onClick={() => setMobileMenuOpen(false)}>
                  <div
                    className={`flex items-center gap-3 mx-2 px-3 py-2 rounded-lg transition-colors ${
                      location.pathname === settingsNavItem.path ? "bg-gray-100 text-gray-600" : "text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    <Settings className="w-4 h-4 flex-shrink-0 opacity-80" />
                    <span className="text-xs font-medium">{settingsNavItem.label}</span>
                  </div>
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      )}

      {/* Mobile menu trigger — no top bar */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden fixed top-4 left-4 z-30 rounded-lg bg-white shadow-sm"
        onClick={() => setMobileMenuOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5 text-gray-600" />
      </Button>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <main className="flex-1 overflow-y-auto p-4 pt-14 md:pt-6 md:p-6 pb-20">
          <Outlet />
        </main>
      </div>

      {/* Floating Spend Card — compact metric widget */}
      <div
        className="fixed bottom-5 right-5 z-50 bg-white rounded-lg shadow-sm px-3 py-2"
        role="status"
        aria-label="Spend today"
      >
        <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wide">
          Spend Today
        </p>
        <p className="text-lg font-semibold text-gray-900 leading-tight">$124.32</p>
      </div>
    </div>
  );
}