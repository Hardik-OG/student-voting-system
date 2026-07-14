import { X } from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  navigationGroups,
  utilityNavigation
} from "@/app/navigation/navigation-config";
import { useAppStore } from "@/platform/state/app-store";

export function MobileMenu() {
  const open = useAppStore((state) => state.mobileMenuOpen);
  const setOpen = useAppStore((state) => state.setMobileMenuOpen);

  if (!open) {
    return null;
  }

  return (
    <div className="overlay-root">
      <button
        aria-label="Close navigation"
        className="overlay-backdrop"
        onClick={() => setOpen(false)}
        type="button"
      />
      <aside className="mobile-menu">
        <header>
          <div>
            <p className="eyebrow">Navigation</p>
            <h2>Explore Ascension</h2>
          </div>
          <button
            aria-label="Close navigation"
            className="icon-button"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X />
          </button>
        </header>
        <nav>
          {navigationGroups.map((group) => (
            <section key={group.label}>
              <p>{group.label}</p>
              <div className="mobile-menu-grid">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    onClick={() => setOpen(false)}
                    to={item.path}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                    {item.phase > 1 ? <small>V{item.phase}</small> : null}
                  </NavLink>
                ))}
              </div>
            </section>
          ))}
          <section>
            <p>Account</p>
            <div className="mobile-menu-grid">
              {utilityNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  onClick={() => setOpen(false)}
                  to={item.path}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </section>
        </nav>
      </aside>
    </div>
  );
}

