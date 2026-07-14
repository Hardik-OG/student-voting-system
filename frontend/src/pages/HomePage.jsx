import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, RefreshCw, ShieldCheck, Vote } from "lucide-react";
import { Alert } from "../components/Alert.jsx";
import { Button } from "../components/Button.jsx";
import { Loading } from "../components/Loading.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { api } from "../lib/api.js";

export const HomePage = () => {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadStatus = async () => {
    setLoading(true);
    setError("");
    try {
      setStatus(await api.get("/election/status"));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  return (
    <section className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
      <div className="max-w-2xl">
        <img src="/college-logo.svg" alt="College logo placeholder" className="mb-8 h-20 w-20 rounded-lg shadow-soft" />
        <div className="mb-5 flex flex-wrap items-center gap-3">
          {status ? <StatusBadge open={status.isOpen} /> : null}
          <span className="text-sm font-medium text-ink-500 dark:text-ink-400">Election Status</span>
        </div>
        <h1 className="text-4xl font-bold leading-tight text-ink-950 dark:text-white sm:text-5xl">
          {status?.title || "Student Council Election"}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-ink-600 dark:text-ink-300">
          A secure college voting portal where each registered Student ID can cast exactly one vote.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button as={Link} to="/vote" className="w-full sm:w-auto">
            <Vote className="h-5 w-5" />
            Vote Now
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button as={Link} to="/admin" variant="secondary" className="w-full sm:w-auto">
            <ShieldCheck className="h-5 w-5" />
            Admin Login
          </Button>
        </div>
        <div className="mt-6">
          {loading ? <Loading label="Checking election status" /> : null}
          {error ? (
            <Alert type="error">
              {error}
              <button type="button" className="ml-2 font-semibold underline" onClick={loadStatus}>
                Retry
              </button>
            </Alert>
          ) : null}
        </div>
      </div>

      <div className="panel p-6">
        <div className="flex items-center justify-between gap-3 border-b border-ink-200 pb-4 dark:border-ink-800">
          <div>
            <p className="text-sm font-medium text-ink-500 dark:text-ink-400">Live Overview</p>
            <h2 className="mt-1 text-2xl font-bold text-ink-950 dark:text-white">Election Desk</h2>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={loadStatus} aria-label="Refresh status">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-ink-200 p-4 dark:border-ink-800">
            <p className="text-sm text-ink-500 dark:text-ink-400">Total Votes</p>
            <p className="mt-2 text-3xl font-bold text-ink-950 dark:text-white">{status?.totalVotes ?? 0}</p>
          </div>
          <div className="rounded-lg border border-ink-200 p-4 dark:border-ink-800">
            <p className="text-sm text-ink-500 dark:text-ink-400">Candidates</p>
            <p className="mt-2 text-3xl font-bold text-ink-950 dark:text-white">{status?.candidateCount ?? 0}</p>
          </div>
        </div>
        <div className="mt-6 rounded-lg bg-ink-100 p-4 text-sm leading-6 text-ink-700 dark:bg-ink-800 dark:text-ink-200">
          Students only need their registered Student ID. The backend validates the ID, checks voting status, and records
          the vote under a database-level one-vote constraint.
        </div>
      </div>
    </section>
  );
};
