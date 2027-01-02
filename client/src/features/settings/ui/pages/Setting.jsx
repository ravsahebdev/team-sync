import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Bell, KeyRound, Moon, Palette, Sun, UserCog } from "lucide-react";

import PageHeader from "../../../../shared/ui/components/PageHeader";
import AppearanceSettings from "../components/AppearanceSettings";
import ChangePassword from "../components/ChangePassword";
import DangerZone from "../components/DangerZone";
import LogoutUser from "../components/LogoutUser";
import NotificationPreferences from "../components/NotificationPreferences";
import WorkspaceSettings from "../components/WorkspaceSettings";

const SETTINGS_TABS = [
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: KeyRound },
  { id: "account", label: "Account", icon: UserCog },
];

const Setting = () => {
  const { mode } = useSelector((store) => store.mode);
  const [activeTab, setActiveTab] = useState("appearance");
  const tabRefs = useRef([]);

  const isLight = (mode || "dark").toLowerCase() === "light";

  const selectTab = (index) => {
    const target = SETTINGS_TABS[index];
    if (!target) return;
    setActiveTab(target.id);
    const node = tabRefs.current[index];
    if (node) {
      node.focus();
      node.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleTabKeyDown = (event, index) => {
    const count = SETTINGS_TABS.length;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectTab((index + 1) % count);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab((index - 1 + count) % count);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(count - 1);
    }
  };

  return (
    <main className="w-full space-y-6 sm:space-y-7 pb-10">
      {/* Page Header */}
      <PageHeader
        heading="Settings"
        subtitle="Manage your interface, alerts, security, and workspace preferences."
      />

      {/* Horizontal Underline Tab Bar */}
      <div className="flex flex-col justify-between gap-3 border-b border-(--border-color)/70 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Settings sections"
          className="-mb-px flex items-center gap-1 overflow-x-auto sm:gap-2"
          style={{ scrollSnapType: "x proximity" }}
        >
          {SETTINGS_TABS.map((tab, index) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`settings-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                style={{ scrollSnapAlign: "start" }}
                className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 px-3.5 pb-3.5 pt-1 text-sm font-medium whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) sm:px-4 ${
                  isSelected
                    ? "text-(--tertiary)"
                    : "text-(--text-muted) hover:text-(--text-primary)"
                }`}
              >
                <Icon size={15} aria-hidden="true" className="shrink-0" />
                <span>{tab.label}</span>

                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 border-b-2 border-(--tertiary)"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Mode Pill */}
        <span className="mb-2.5 hidden w-fit shrink-0 items-center gap-1.5 rounded-full border border-(--tertiary)/35 bg-(--tertiary)/8 px-3 py-1 text-xs font-medium text-(--tertiary) sm:inline-flex">
          {isLight ? (
            <Sun size={13} aria-hidden="true" />
          ) : (
            <Moon size={13} aria-hidden="true" />
          )}
          <span>{isLight ? "Light Mode" : "Dark Mode"}</span>
        </span>
      </div>

      {/* Tab Panels */}
      <div className="min-w-0">
        <div
          role="tabpanel"
          aria-labelledby="settings-tab-appearance"
          hidden={activeTab !== "appearance"}
        >
          {activeTab === "appearance" && <AppearanceSettings />}
        </div>

        <div
          role="tabpanel"
          aria-labelledby="settings-tab-notifications"
          hidden={activeTab !== "notifications"}
        >
          {activeTab === "notifications" && <NotificationPreferences />}
        </div>

        <div
          role="tabpanel"
          aria-labelledby="settings-tab-security"
          hidden={activeTab !== "security"}
        >
          {activeTab === "security" && <ChangePassword />}
        </div>

        <div
          role="tabpanel"
          aria-labelledby="settings-tab-account"
          hidden={activeTab !== "account"}
        >
          {activeTab === "account" && (
            <div className="space-y-7">
              <WorkspaceSettings />
              <LogoutUser />
              <DangerZone />
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Setting;
