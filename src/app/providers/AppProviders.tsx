import { useEffect, useState, type ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/platform/theme/ThemeProvider";
import { initializeDatabase } from "@/platform/database/database";
import { Button } from "@/design-system/components";

interface AppProvidersProps {
  readonly children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [databaseState, setDatabaseState] = useState<
    "opening" | "ready" | "error"
  >("opening");

  useEffect(() => {
    void initializeDatabase()
      .then(() => setDatabaseState("ready"))
      .catch(() => setDatabaseState("error"));
  }, []);

  if (databaseState === "opening") {
    return (
      <div className="startup-screen">
        <span className="brand-mark brand-mark-large">A</span>
        <p>Preparing your private workspace...</p>
      </div>
    );
  }

  if (databaseState === "error") {
    return (
      <div className="startup-screen">
        <span className="brand-mark brand-mark-large">A</span>
        <h1>Local storage could not be opened</h1>
        <p>
          Ascension needs IndexedDB access to protect your offline records.
          Check private-browsing or storage restrictions, then retry.
        </p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ThemeProvider>{children}</ThemeProvider>
    </BrowserRouter>
  );
}

