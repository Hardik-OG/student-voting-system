import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Download,
  FileUp,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  RotateCcw,
  Trash2,
  Trophy,
  UserCheck,
  Users,
  Vote
} from "lucide-react";
import { Alert } from "../components/Alert.jsx";
import { Button } from "../components/Button.jsx";
import { Loading } from "../components/Loading.jsx";
import { Modal } from "../components/Modal.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { api } from "../lib/api.js";
import { formatDateTime, percent } from "../lib/format.js";

const emptyCandidate = {
  name: "",
  position: "",
  photoUrl: "",
  shortDescription: ""
};

const emptyStudent = {
  studentId: "",
  name: "",
  department: "",
  year: ""
};

const tabs = [
  { id: "results", label: "Results", icon: BarChart3 },
  { id: "candidates", label: "Candidates", icon: Vote },
  { id: "students", label: "Students", icon: Users },
  { id: "voters", label: "Voters", icon: UserCheck }
];

export const AdminDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("results");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [status, setStatus] = useState(null);
  const [results, setResults] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [students, setStudents] = useState([]);
  const [candidateForm, setCandidateForm] = useState(emptyCandidate);
  const [editingCandidateId, setEditingCandidateId] = useState(null);
  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [csvFile, setCsvFile] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null);

  const winnerText = useMemo(() => {
    if (!results?.winners?.length) return "No winner yet";
    if (results.winners.length === 1) return results.winners[0].name;
    return `Tie: ${results.winners.map((candidate) => candidate.name).join(", ")}`;
  }, [results]);

  const showAlert = useCallback((type, message) => {
    setAlert({ type, message });
    window.setTimeout(() => setAlert(null), 5000);
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [nextStatus, nextCandidates, nextStudents, nextResults] = await Promise.all([
        api.get("/election/status"),
        api.get("/admin/candidates"),
        api.get("/admin/students"),
        api.get("/admin/results")
      ]);
      setStatus(nextStatus);
      setCandidates(nextCandidates.candidates);
      setStudents(nextStudents.students);
      setResults(nextResults);
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setLoading(false);
    }
  }, [showAlert]);

  const refreshResults = useCallback(async () => {
    try {
      const [nextStatus, nextResults] = await Promise.all([api.get("/election/status"), api.get("/admin/results")]);
      setStatus(nextStatus);
      setResults(nextResults);
    } catch (err) {
      showAlert("error", err.message);
    }
  }, [showAlert]);

  useEffect(() => {
    loadDashboard();
    const interval = window.setInterval(refreshResults, 5000);
    return () => window.clearInterval(interval);
  }, [loadDashboard, refreshResults]);

  const saveCandidate = async (event) => {
    event.preventDefault();
    setActionLoading(true);
    try {
      if (editingCandidateId) {
        await api.put(`/admin/candidates/${editingCandidateId}`, candidateForm);
        showAlert("success", "Candidate updated successfully.");
      } else {
        await api.post("/admin/candidates", candidateForm);
        showAlert("success", "Candidate added successfully.");
      }
      setCandidateForm(emptyCandidate);
      setEditingCandidateId(null);
      await loadDashboard();
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const editCandidate = (candidate) => {
    setEditingCandidateId(candidate.id);
    setCandidateForm({
      name: candidate.name,
      position: candidate.position,
      photoUrl: candidate.photoUrl,
      shortDescription: candidate.shortDescription
    });
    setActiveTab("candidates");
  };

  const addStudent = async (event) => {
    event.preventDefault();
    setActionLoading(true);
    try {
      await api.post("/admin/students", { ...studentForm, year: Number(studentForm.year) });
      setStudentForm(emptyStudent);
      showAlert("success", "Student ID added successfully.");
      await loadDashboard();
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const importCsv = async (event) => {
    event.preventDefault();
    if (!csvFile) return;

    const formData = new FormData();
    formData.append("file", csvFile);
    setActionLoading(true);
    try {
      const data = await api.post("/admin/students/import", formData);
      setCsvFile(null);
      event.target.reset();
      showAlert("success", `${data.summary.created} created, ${data.summary.updated} updated.`);
      await loadDashboard();
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const runConfirmedAction = async () => {
    if (!confirmAction) return;
    setActionLoading(true);
    try {
      await confirmAction.action();
      setConfirmAction(null);
      await loadDashboard();
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const controlElection = async (mode) => {
    setActionLoading(true);
    try {
      const endpoint = mode === "open" ? "/admin/election/open" : "/admin/election/close";
      const data = await api.post(endpoint);
      showAlert("success", data.message);
      await loadDashboard();
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const exportResults = async () => {
    setActionLoading(true);
    try {
      const blob = await api.download("/admin/results/export");
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "student-voting-results.csv";
      link.click();
      window.URL.revokeObjectURL(url);
      showAlert("success", "Results exported successfully.");
    } catch (err) {
      showAlert("error", err.message);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-civic-700 dark:text-civic-300">Admin Panel</p>
          <h1 className="mt-2 text-3xl font-bold text-ink-950 dark:text-white">Election Dashboard</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {status ? <StatusBadge open={status.isOpen} /> : null}
          <Button type="button" variant="secondary" size="sm" onClick={refreshResults}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={exportResults} disabled={actionLoading}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {alert ? (
        <div className="mb-5">
          <Alert type={alert.type}>{alert.message}</Alert>
        </div>
      ) : null}

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Votes" value={results?.totalVotes ?? 0} />
        <StatCard label="Candidates" value={candidates.length} />
        <StatCard label="Winner" value={winnerText} compact />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition ${
                active
                  ? "bg-civic-700 text-white dark:bg-civic-500 dark:text-ink-950"
                  : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-200 dark:hover:bg-ink-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {loading ? <Loading label="Loading dashboard" /> : null}

      {!loading && activeTab === "results" ? (
        <ResultsPanel
          results={results}
          status={status}
          actionLoading={actionLoading}
          onOpen={() => controlElection("open")}
          onClose={() => controlElection("close")}
          onReset={() =>
            setConfirmAction({
              title: "Reset Voting",
              body: "This removes all votes, marks every student as not voted, and closes the election.",
              confirmLabel: "Reset Voting",
              action: async () => {
                const data = await api.post("/admin/election/reset");
                showAlert("success", data.message);
              }
            })
          }
        />
      ) : null}

      {!loading && activeTab === "candidates" ? (
        <CandidatesPanel
          candidateForm={candidateForm}
          setCandidateForm={setCandidateForm}
          editingCandidateId={editingCandidateId}
          setEditingCandidateId={setEditingCandidateId}
          candidates={candidates}
          actionLoading={actionLoading}
          onSave={saveCandidate}
          onEdit={editCandidate}
          onDelete={(candidate) =>
            setConfirmAction({
              title: "Delete Candidate",
              body: `Delete ${candidate.name}? Candidates with recorded votes are protected by the backend.`,
              confirmLabel: "Delete Candidate",
              action: async () => {
                const data = await api.delete(`/admin/candidates/${candidate.id}`);
                showAlert("success", data.message);
              }
            })
          }
        />
      ) : null}

      {!loading && activeTab === "students" ? (
        <StudentsPanel
          studentForm={studentForm}
          setStudentForm={setStudentForm}
          students={students}
          actionLoading={actionLoading}
          onAdd={addStudent}
          onImport={importCsv}
          onCsvChange={setCsvFile}
          onDelete={(student) =>
            setConfirmAction({
              title: "Delete Student ID",
              body: `Delete ${student.studentId}? Students with recorded votes are protected by the backend.`,
              confirmLabel: "Delete Student",
              action: async () => {
                const data = await api.delete(`/admin/students/${encodeURIComponent(student.studentId)}`);
                showAlert("success", data.message);
              }
            })
          }
        />
      ) : null}

      {!loading && activeTab === "voters" ? <VotersPanel voters={results?.voters || []} /> : null}

      <Modal
        open={Boolean(confirmAction)}
        title={confirmAction?.title}
        confirmLabel={confirmAction?.confirmLabel}
        onClose={() => setConfirmAction(null)}
        onConfirm={runConfirmedAction}
        loading={actionLoading}
      >
        {confirmAction?.body}
      </Modal>
    </section>
  );
};

const StatCard = ({ label, value, compact }) => (
  <div className="panel p-5">
    <p className="text-sm text-ink-500 dark:text-ink-400">{label}</p>
    <p className={`mt-2 font-bold text-ink-950 dark:text-white ${compact ? "text-xl" : "text-3xl"}`}>{value}</p>
  </div>
);

const ResultsPanel = ({ results, status, actionLoading, onOpen, onClose, onReset }) => (
  <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
    <div className="panel p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-ink-950 dark:text-white">Live Results</h2>
          <p className="text-sm text-ink-500 dark:text-ink-400">Updated {formatDateTime(new Date())}</p>
        </div>
        <Trophy className="h-7 w-7 text-brass-500" />
      </div>
      <div className="space-y-4">
        {(results?.candidates || []).map((candidate) => (
          <div key={candidate.id} className="rounded-lg border border-ink-200 p-4 dark:border-ink-800">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="font-semibold text-ink-950 dark:text-white">{candidate.name}</p>
                <p className="text-sm text-ink-500 dark:text-ink-400">{candidate.position}</p>
              </div>
              <p className="text-sm font-bold text-ink-900 dark:text-ink-100">
                {candidate.votes} votes ({percent(candidate.percentage)})
              </p>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-ink-100 dark:bg-ink-800">
              <div
                className="h-full rounded-full bg-civic-600 transition-all"
                style={{ width: `${Math.min(candidate.percentage, 100)}%` }}
              />
            </div>
          </div>
        ))}
        {results?.candidates?.length === 0 ? (
          <p className="rounded-lg border border-dashed border-ink-300 p-6 text-center text-sm text-ink-500 dark:border-ink-700 dark:text-ink-400">
            No candidates have been added.
          </p>
        ) : null}
      </div>
    </div>

    <div className="panel p-5">
      <h2 className="text-xl font-bold text-ink-950 dark:text-white">Election Controls</h2>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-ink-100 p-3 dark:bg-ink-800">
        <span className="text-sm font-medium text-ink-700 dark:text-ink-200">Status</span>
        {status ? <StatusBadge open={status.isOpen} /> : null}
      </div>
      <div className="mt-5 grid gap-3">
        <Button type="button" onClick={onOpen} disabled={actionLoading || status?.isOpen}>
          <Power className="h-4 w-4" />
          Open Voting
        </Button>
        <Button type="button" variant="warning" onClick={onClose} disabled={actionLoading || !status?.isOpen}>
          <Power className="h-4 w-4" />
          Close Voting
        </Button>
        <Button type="button" variant="danger" onClick={onReset} disabled={actionLoading}>
          <RotateCcw className="h-4 w-4" />
          Reset Voting
        </Button>
      </div>
      <div className="mt-6 border-t border-ink-200 pt-5 dark:border-ink-800">
        <p className="text-sm text-ink-500 dark:text-ink-400">Current Winner</p>
        <p className="mt-1 text-2xl font-bold text-ink-950 dark:text-white">
          {results?.winners?.length ? results.winners.map((winner) => winner.name).join(", ") : "No winner yet"}
        </p>
      </div>
    </div>
  </div>
);

const CandidatesPanel = ({
  candidateForm,
  setCandidateForm,
  editingCandidateId,
  setEditingCandidateId,
  candidates,
  actionLoading,
  onSave,
  onEdit,
  onDelete
}) => (
  <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
    <form onSubmit={onSave} className="panel p-5">
      <h2 className="text-xl font-bold text-ink-950 dark:text-white">
        {editingCandidateId ? "Edit Candidate" : "Add Candidate"}
      </h2>
      <div className="mt-5 space-y-4">
        <TextField label="Name" value={candidateForm.name} onChange={(value) => setCandidateForm((current) => ({ ...current, name: value }))} required />
        <TextField label="Position" value={candidateForm.position} onChange={(value) => setCandidateForm((current) => ({ ...current, position: value }))} required />
        <TextField label="Photo URL" type="url" value={candidateForm.photoUrl} onChange={(value) => setCandidateForm((current) => ({ ...current, photoUrl: value }))} required />
        <div>
          <label className="label" htmlFor="shortDescription">
            Short Description
          </label>
          <textarea
            id="shortDescription"
            className="field mt-2 min-h-28 resize-y"
            value={candidateForm.shortDescription}
            onChange={(event) => setCandidateForm((current) => ({ ...current, shortDescription: event.target.value }))}
            required
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit" disabled={actionLoading}>
            <Plus className="h-4 w-4" />
            {editingCandidateId ? "Save Changes" : "Add Candidate"}
          </Button>
          {editingCandidateId ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setCandidateForm(emptyCandidate);
                setEditingCandidateId(null);
              }}
            >
              Cancel
            </Button>
          ) : null}
        </div>
      </div>
    </form>

    <div className="grid gap-4 md:grid-cols-2">
      {candidates.map((candidate) => (
        <article key={candidate.id} className="panel overflow-hidden">
          <img src={candidate.photoUrl} alt={candidate.name} className="h-44 w-full object-cover" />
          <div className="p-5">
            <p className="text-sm font-semibold text-civic-700 dark:text-civic-300">{candidate.position}</p>
            <h3 className="mt-1 text-xl font-bold text-ink-950 dark:text-white">{candidate.name}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-600 dark:text-ink-300">{candidate.shortDescription}</p>
            <div className="mt-5 flex gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={() => onEdit(candidate)}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
              <Button type="button" variant="danger" size="sm" onClick={() => onDelete(candidate)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          </div>
        </article>
      ))}
      {candidates.length === 0 ? (
        <p className="panel p-6 text-center text-sm text-ink-500 dark:text-ink-400">No candidates have been added.</p>
      ) : null}
    </div>
  </div>
);

const StudentsPanel = ({ studentForm, setStudentForm, students, actionLoading, onAdd, onImport, onCsvChange, onDelete }) => (
  <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
    <div className="space-y-6">
      <form onSubmit={onAdd} className="panel p-5">
        <h2 className="text-xl font-bold text-ink-950 dark:text-white">Add Student ID</h2>
        <div className="mt-5 space-y-4">
          <TextField label="Student ID" value={studentForm.studentId} onChange={(value) => setStudentForm((current) => ({ ...current, studentId: value }))} required />
          <TextField label="Name" value={studentForm.name} onChange={(value) => setStudentForm((current) => ({ ...current, name: value }))} required />
          <TextField label="Department" value={studentForm.department} onChange={(value) => setStudentForm((current) => ({ ...current, department: value }))} required />
          <TextField label="Year" type="number" min="1" max="10" value={studentForm.year} onChange={(value) => setStudentForm((current) => ({ ...current, year: value }))} required />
          <Button type="submit" disabled={actionLoading}>
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        </div>
      </form>

      <form onSubmit={onImport} className="panel p-5">
        <h2 className="text-xl font-bold text-ink-950 dark:text-white">Import Students</h2>
        <div className="mt-5 space-y-4">
          <input
            className="field"
            type="file"
            accept=".csv,text/csv"
            onChange={(event) => onCsvChange(event.target.files?.[0] || null)}
          />
          <Button type="submit" variant="secondary" disabled={actionLoading}>
            <FileUp className="h-4 w-4" />
            Import CSV
          </Button>
        </div>
      </form>
    </div>

    <div className="panel overflow-hidden">
      <div className="border-b border-ink-200 p-5 dark:border-ink-800">
        <h2 className="text-xl font-bold text-ink-950 dark:text-white">Student Database</h2>
      </div>
      <ResponsiveTable
        headers={["Student ID", "Name", "Department", "Year", "Has Voted", ""]}
        rows={students.map((student) => [
          student.studentId,
          student.name,
          student.department,
          student.year,
          student.hasVoted ? "Yes" : "No",
          <Button key={student.studentId} type="button" variant="danger" size="sm" onClick={() => onDelete(student)}>
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        ])}
      />
    </div>
  </div>
);

const VotersPanel = ({ voters }) => (
  <div className="panel overflow-hidden">
    <div className="border-b border-ink-200 p-5 dark:border-ink-800">
      <h2 className="text-xl font-bold text-ink-950 dark:text-white">Students Who Have Voted</h2>
    </div>
    <ResponsiveTable
      headers={["Student ID", "Name", "Department", "Year", "Candidate", "Voted At"]}
      rows={voters.map((voter) => [
        voter.studentId,
        voter.name,
        voter.department,
        voter.year,
        voter.candidateName || "Not available",
        formatDateTime(voter.votedAt)
      ])}
    />
  </div>
);

const TextField = ({ label, value, onChange, type = "text", ...props }) => {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <input id={id} className="field mt-2" type={type} value={value} onChange={(event) => onChange(event.target.value)} {...props} />
    </div>
  );
};

const ResponsiveTable = ({ headers, rows }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full divide-y divide-ink-200 text-left text-sm dark:divide-ink-800">
      <thead className="bg-ink-100 text-xs uppercase tracking-wide text-ink-500 dark:bg-ink-800 dark:text-ink-300">
        <tr>
          {headers.map((header) => (
            <th key={header} className="px-4 py-3 font-semibold">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-ink-200 bg-white dark:divide-ink-800 dark:bg-ink-900">
        {rows.length > 0 ? (
          rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="align-top">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3 text-ink-700 dark:text-ink-200">
                  {cell}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td className="px-4 py-8 text-center text-ink-500 dark:text-ink-400" colSpan={headers.length}>
              No records found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);
