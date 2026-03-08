import type { ReactNode } from "react";
import {
  Bell,
  Key,
  Shield,
  Plug,
  Route,
  Sliders,
} from "lucide-react";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Bell;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm mb-4">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <Icon className="w-4 h-4 text-gray-500" />
        <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function Settings() {
  return (
    <div className="p-4 sm:p-6 max-w-[800px] mx-auto">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-sm text-gray-500">
          Integrations, model routing, and automation preferences
        </p>
      </div>

      <Section icon={Plug} title="Integrations">
        <p className="text-xs text-gray-500 mb-3">
          Connect external services and APIs. Configure credentials per business.
        </p>
        <div className="text-xs text-gray-400">No integrations configured.</div>
      </Section>

      <Section icon={Route} title="Model routing">
        <p className="text-xs text-gray-500 mb-3">
          Default models per agent type and overrides per business.
        </p>
        <div className="text-xs text-gray-400">Using default routing.</div>
      </Section>

      <Section icon={Bell} title="Notification preferences">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs">Approval requests</Label>
              <p className="text-[11px] text-gray-500 mt-0.5">When actions need approval</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs">Error alerts</Label>
              <p className="text-[11px] text-gray-500 mt-0.5">When automations fail</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs">Daily summary</Label>
              <p className="text-[11px] text-gray-500 mt-0.5">Digest of activity</p>
            </div>
            <Switch />
          </div>
        </div>
      </Section>

      <Section icon={Sliders} title="Automation thresholds">
        <p className="text-xs text-gray-500 mb-3">
          Confidence and retry limits for automated actions.
        </p>
        <div className="text-xs text-gray-400">Using default thresholds.</div>
      </Section>

      <Section icon={Key} title="API keys">
        <p className="text-xs text-gray-500 mb-3">
          Credentials for API access. Rotate periodically.
        </p>
        <div className="flex items-center justify-between py-2 text-xs">
          <span className="text-gray-600 font-mono">sk_••••••••••••</span>
          <span className="text-gray-400">Reveal</span>
        </div>
      </Section>

      <Section icon={Shield} title="Security">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-xs">Two-factor authentication</Label>
              <p className="text-[11px] text-gray-500 mt-0.5">Extra sign-in security</p>
            </div>
            <Switch />
          </div>
          <Separator />
          <button type="button" className="text-xs text-gray-600 hover:text-gray-900">
            Change password
          </button>
        </div>
      </Section>
    </div>
  );
}
