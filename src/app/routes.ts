import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { MissionControl } from "./pages/MissionControl";
import { Inbox } from "./pages/Inbox";
import { Businesses } from "./pages/Businesses";
import { BusinessDetail } from "./pages/BusinessDetail";
import { Agents } from "./pages/Agents";
import { Analytics } from "./pages/Analytics";
import { Chat } from "./pages/Chat";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: MissionControl },
      { path: "inbox", Component: Inbox },
      { path: "businesses", Component: Businesses },
      { path: "businesses/:businessId", Component: BusinessDetail },
      { path: "agents", Component: Agents },
      { path: "analytics", Component: Analytics },
      { path: "chat", Component: Chat },
      { path: "settings", Component: Settings },
    ],
  },
]);
