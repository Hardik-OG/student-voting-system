import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType
} from "react";
import { ArrowRight, Dumbbell, Scale, Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { allNavigationItems } from "@/app/navigation/navigation-config";
import { useAppStore } from "@/platform/state/app-store";

interface CommandItem {
  readonly id: string;
  readonly label: string;
  readonly group: string;
  readonly keywords: string;
  readonly icon: ComponentType<{ className?: string }>;
  readonly run: () => void;
}

export function CommandPalette() {
  const open = useAppStore((state) => state.commandPaletteOpen);
  const setOpen = useAppStore((state) => state.setCommandPaletteOpen);
  const setWeightLogOpen = useAppStore((state) => state.setWeightLogOpen);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!open);
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const commands = useMemo<readonly CommandItem[]>(
    () => [
      {
        id: "start-workout",
        label: "Start a workout",
        group: "Quick actions",
        keywords: "training exercise begin",
        icon: Dumbbell,
        run: () => {
          void navigate("/workouts");
        }
      },
      {
        id: "log-weight",
        label: "Log current weight",
        group: "Quick actions",
        keywords: "body measurement scale",
        icon: Scale,
        run: () => setWeightLogOpen(true)
      },
      ...allNavigationItems.map((item) => ({
        id: `navigate-${item.path}`,
        label: `Go to ${item.label}`,
        group: "Navigate",
        keywords: item.label.toLowerCase(),
        icon: item.icon,
        run: () => {
          void navigate(item.path);
        }
      }))
    ],
    [navigate, setWeightLogOpen]
  );

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = commands.filter(
    (command) =>
      !normalizedQuery ||
      `${command.label} ${command.keywords}`.toLowerCase().includes(normalizedQuery)
  );

  if (!open) {
    return null;
  }

  const execute = (command: CommandItem) => {
    command.run();
    setQuery("");
    setOpen(false);
  };

  return (
    <div className="overlay-root command-overlay">
      <button
        aria-label="Close command palette"
        className="overlay-backdrop"
        onClick={() => setOpen(false)}
        type="button"
      />
      <section
        aria-label="Command palette"
        aria-modal="true"
        className="command-palette"
        role="dialog"
      >
        <header className="command-search">
          <Search />
          <input
            aria-label="Search commands"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search screens and actions..."
            ref={inputRef}
            value={query}
          />
          <button
            aria-label="Close command palette"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X />
          </button>
        </header>
        <div className="command-results">
          {filtered.length ? (
            filtered.map((command) => (
              <button
                className="command-result"
                key={command.id}
                onClick={() => execute(command)}
                type="button"
              >
                <span className="command-result-icon">
                  <command.icon />
                </span>
                <span>
                  <strong>{command.label}</strong>
                  <small>{command.group}</small>
                </span>
                <ArrowRight />
              </button>
            ))
          ) : (
            <div className="command-empty">
              No commands match “{query}”.
            </div>
          )}
        </div>
        <footer>
          <span>
            <kbd>Esc</kbd> close
          </span>
          <span>Offline commands remain available</span>
        </footer>
      </section>
    </div>
  );
}
