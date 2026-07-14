import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { AppShell } from "@/app/shell/AppShell";
import { DashboardScreen } from "@/dashboard/DashboardScreen";
import { allNavigationItems } from "@/app/navigation/navigation-config";
import { Skeleton } from "@/design-system/components";

const ProfileScreen = lazy(() =>
  import("@/modules/profile/ProfileScreen").then((module) => ({
    default: module.ProfileScreen
  }))
);
const SettingsScreen = lazy(() =>
  import("@/modules/settings/SettingsScreen").then((module) => ({
    default: module.SettingsScreen
  }))
);
const ModuleFoundationScreen = lazy(() =>
  import("@/modules/foundation/ModuleFoundationScreen").then((module) => ({
    default: module.ModuleFoundationScreen
  }))
);
const NotFoundScreen = lazy(() =>
  import("@/modules/foundation/NotFoundScreen").then((module) => ({
    default: module.NotFoundScreen
  }))
);

const foundationRoutes = allNavigationItems.filter(
  (item) => item.phase > 1 && item.path !== "/"
);

export function App() {
  return (
    <Suspense fallback={<RouteLoadingState />}>
      <Routes>
        <Route element={<AppShell />}>
          <Route element={<DashboardScreen />} index />
          <Route element={<ProfileScreen />} path="profile" />
          <Route element={<SettingsScreen />} path="settings" />
          {foundationRoutes.map((item) => (
            <Route
              element={<ModuleFoundationScreen item={item} />}
              key={item.path}
              path={item.path.slice(1)}
            />
          ))}
          <Route element={<NotFoundScreen />} path="*" />
        </Route>
      </Routes>
    </Suspense>
  );
}

function RouteLoadingState() {
  return (
    <div className="content-page">
      <Skeleton className="profile-hero-skeleton" />
      <Skeleton className="settings-card-skeleton" />
    </div>
  );
}
