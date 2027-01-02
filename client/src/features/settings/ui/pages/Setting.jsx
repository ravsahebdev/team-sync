import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import {
  ArrowUpRight,
  Bell,
  KeyRound,
  Palette,
  UserCog,
} from "lucide-react";

import PageHeader from "../../../../shared/ui/components/PageHeader";
import { getInitials } from "../../../../shared/utils/getInitials";
import AppearanceSettings from "../components/AppearanceSettings";
import ChangePassword from "../components/ChangePassword";
import DangerZone from "../components/DangerZone";
import LogoutUser from "../components/LogoutUser";
import NotificationPreferences from "../components/NotificationPreferences";
import WorkspaceSettings from "../components/WorkspaceSettings";

const SETTINGS_TABS = [
  {
    id: "appearance",
    label: "Appearance",
    description: "Theme & interface",
    icon: Palette,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Alerts & updates",
    icon: Bell,
  },
  {
    id: "security",
    label: "Security",
    description: "Password & session",
    icon: KeyRound,
  },
  {
    id: "account",
    label: "Account",
    description: "Workspace & sign out",
    icon: UserCog,
  },
];

const Setting = () => {
  const employee = useSelector((store) => store.auth.employee);
  const [activeTab, setActiveTab] = useState("appearance");
  const tabRefs = useRef([]);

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
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectTab((index + 1) % count);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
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

  const isActive = (employee?.status || "active").toLowerCase() === "active";

  return (
    <main className="w-full space-y-4 sm:space-y-5.5 pb-8">
      {/* Page Header */}
      <PageHeader
        heading="Settings"
        subtitle="Manage your interface, alerts, security, and workspace preferences."
      />

      {/* Account Identity Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex min-w-0 items-center gap-3.5">
          {employee?.avatar ? (
            <img
              src={employee.avatar}
              alt=""
              className="size-12 shrink-0 rounded-xl border border-(--border-color) object-cover sm:size-13"
            />
          ) : (
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-(--tertiary)/30 bg-(--tertiary)/10 text-sm font-bold text-(--tertiary) sm:size-13">
              {getInitials(employee?.name || "TS")}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-semibold text-(--text-primary) sm:text-base">
                {employee?.name || "TeamSync Member"}
              </p>
              <span className="rounded-full border border-(--tertiary)/25 bg-(--tertiary)/10 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-(--tertiary)">
                {employee?.role || "employee"}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                  isActive
                    ? "bg-(--status-active-bg) text-(--status-active-text)"
                    : "bg-(--status-inactive-bg) text-(--status-inactive-text)"
                }`}
              >
                {employee?.status || "active"}
              </span>
            </div>

            <p className="mt-0.5 truncate text-xs text-(--text-muted)">
              {employee?.email || ""}
              {employee?.department ? ` · ${employee.department}` : ""}
            </p>
          </div>
        </div>

        <Link
          to="/home/my-profile"
          className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 py-2 text-xs font-semibold text-(--text-primary) transition hover:border-(--tertiary)/40 hover:text-(--tertiary)"
        >
          <span>View Profile</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </section>

      {/* Modern Responsive Split Settings Layout */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[248px_minmax(0,1fr)] lg:items-start lg:gap-6">
        {/* Settings Navigation Rail (Horizontal Scroll on Mobile, Sticky Rail on Desktop) */}
        <nav
          aria-label="Settings sections"
          className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-2 lg:sticky lg:top-22 lg:p-2.5"
        >
          <div
            role="tablist"
            aria-label="Settings tabs"
            className="flex gap-1.5 overflow-x-auto lg:flex-col lg:overflow-visible"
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
                  className={`relative flex shrink-0 cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) lg:w-full lg:px-3.5 lg:py-3 ${
                    isSelected
                      ? "bg-(--tertiary)/10 text-(--tertiary)"
                      : "text-(--text-secondary) hover:bg-(--row-hover-bg) hover:text-(--text-primary)"
                  }`}
                >
                  {/* Non-color shape indicator (WCAG 1.4.1) */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 bottom-0 border-b-2 border-(--tertiary) lg:inset-y-2.5 lg:left-0 lg:right-auto lg:border-b-0 lg:border-l-[3px]"
                    />
                  )}

                  <div
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition ${
                      isSelected
                        ? "bg-(--tertiary)/15 text-(--tertiary)"
                        : "bg-(--bg-main) text-(--text-muted)"
                    }`}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <p className="whitespace-nowrap text-xs font-semibold sm:text-sm">
                      {tab.label}
                    </p>
                    <p className="hidden truncate text-[11px] text-(--text-muted) lg:block">
                      {tab.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Active Panel */}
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
              <div className="space-y-4 sm:space-y-5">
                <WorkspaceSettings />
                <LogoutUser />
                <DangerZone />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Setting;
