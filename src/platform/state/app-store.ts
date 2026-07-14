import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppUiState {
  readonly sidebarCollapsed: boolean;
  readonly mobileMenuOpen: boolean;
  readonly commandPaletteOpen: boolean;
  readonly notificationCenterOpen: boolean;
  readonly weightLogOpen: boolean;
  readonly dashboardEditing: boolean;
  toggleSidebar: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setNotificationCenterOpen: (open: boolean) => void;
  setWeightLogOpen: (open: boolean) => void;
  setDashboardEditing: (editing: boolean) => void;
}

export const useAppStore = create<AppUiState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      mobileMenuOpen: false,
      commandPaletteOpen: false,
      notificationCenterOpen: false,
      weightLogOpen: false,
      dashboardEditing: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      setCommandPaletteOpen: (commandPaletteOpen) =>
        set({ commandPaletteOpen }),
      setNotificationCenterOpen: (notificationCenterOpen) =>
        set({ notificationCenterOpen }),
      setWeightLogOpen: (weightLogOpen) => set({ weightLogOpen }),
      setDashboardEditing: (dashboardEditing) => set({ dashboardEditing })
    }),
    {
      name: "ascension-ui",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed
      })
    }
  )
);
