import { Menu, Plus } from "lucide-react";
import { NavLink } from "react-router-dom";
import { mobileNavigation } from "@/app/navigation/navigation-config";
import { useAppStore } from "@/platform/state/app-store";
import { cn } from "@/shared/lib/cn";

export function MobileNavigation() {
  const setMobileMenuOpen = useAppStore((state) => state.setMobileMenuOpen);
  const setWeightLogOpen = useAppStore((state) => state.setWeightLogOpen);

  return (
    <nav aria-label="Mobile navigation" className="mobile-navigation">
      {mobileNavigation.slice(0, 2).map((item) => (
        <MobileLink item={item} key={item.path} />
      ))}
      <button
        aria-label="Open quick log"
        className="mobile-log-button"
        onClick={() => setWeightLogOpen(true)}
        type="button"
      >
        <Plus />
        <span>Log</span>
      </button>
      {mobileNavigation.slice(2, 3).map((item) => (
        <MobileLink item={item} key={item.path} />
      ))}
      <button
        className="mobile-nav-item"
        onClick={() => setMobileMenuOpen(true)}
        type="button"
      >
        <Menu />
        <span>More</span>
      </button>
    </nav>
  );
}

function MobileLink({
  item
}: {
  readonly item: (typeof mobileNavigation)[number];
}) {
  return (
    <NavLink
      className={({ isActive }) =>
        cn("mobile-nav-item", isActive && "mobile-nav-item-active")
      }
      end={item.path === "/"}
      to={item.path}
    >
      <item.icon />
      <span>{item.label}</span>
    </NavLink>
  );
}

