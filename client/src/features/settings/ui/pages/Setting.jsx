import PageHeader from "../../../../shared/ui/components/PageHeader";
import WorkspaceSettings from "../components/WorkspaceSettings";
import NotificationPreferences from "../components/NotificationPreferences";
import AppearanceSettings from "../components/AppearanceSettings";
import ChangePassword from "../components/ChangePassword";
import LogoutUser from "../components/LogoutUser";
import DangerZone from "../components/DangerZone";

const Setting = () => {
  return (
    <main className="space-y-4 ms:space-y-5.5 pb-8">
      {/* Page Header */}
      <PageHeader
        heading="Settings"
        subtitle="Manage your preferences and workspace settings."
      />

      {/* Notification Settings */}
      <NotificationPreferences />

      {/* Appearance Settings */}
      <AppearanceSettings />

      {/* Password & Security */}
      <ChangePassword />

      {/* Workspace Settings */}
      <WorkspaceSettings />

      {/* Logout */}
      <LogoutUser />

      {/* Danger Zone */}
      <DangerZone />
    </main>
  );
};

export default Setting;
