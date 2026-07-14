import { Outlet } from "react-router-dom";
import { AppHeader } from "./AppHeader";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileMenu } from "./MobileMenu";
import { MobileNavigation } from "./MobileNavigation";
import { CommandPalette } from "@/platform/commands/CommandPalette";
import { NotificationCenter } from "@/platform/notifications/NotificationCenter";
import { PwaUpdatePrompt } from "@/platform/pwa/PwaUpdatePrompt";
import { WeightLogDialog } from "@/modules/body/WeightLogDialog";

export function AppShell() {
  return (
    <div className="app-shell">
      <DesktopSidebar />
      <div className="app-frame">
        <AppHeader />
        <main className="app-main">
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
      <MobileMenu />
      <CommandPalette />
      <NotificationCenter />
      <WeightLogDialog />
      <PwaUpdatePrompt />
    </div>
  );
}

