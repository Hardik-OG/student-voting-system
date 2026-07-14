import { useEffect, useState } from "react";
import { CheckCircle2, IdCard, Send, Vote } from "lucide-react";
import { Alert } from "../components/Alert.jsx";
import { Button } from "../components/Button.jsx";
import { Loading } from "../components/Loading.jsx";
import { Modal } from "../components/Modal.jsx";
import { StatusBadge } from "../components/StatusBadge.jsx";
import { api } from "../lib/api.js";

export const VotePage = () => {
  const [status, setStatus] = useState(null);
  const [studentId, setStudentId] = useState("");
  const [student, setStudent] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    api
      .get("/election/status")
      .then(setStatus)
      .catch((err) => setError(err.message))
      .finally(() => setCheckingStatus(false));
  }, []);

  const verifyStudent = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    setSuccess(false);
    setStudent(null);
    setCandidates([]);

    try {
      const data = await api.post("/vote/verify", { studentId });
      setStudent(data.student);
      setCandidates(data.candidates);
      setMessage(`Welcome, ${data.student.name}. Select one candidate to continue.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const castVote = async () => {
    if (!selectedCandidate) return;

    setLoading(true);
    setError("");
    try {
      const data = await api.post("/vote/cast", {
        studentId,
        candidateId: selectedCandidate.id
      });
      setSuccess(true);
      setMessage(data.message);
      setStudent(null);
      setCandidates([]);
      setSelectedCandidate(null);
      setStudentId("");
    } catch (err) {
      setError(err.message);
      setSelectedCandidate(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-civic-700 dark:text-civic-300">Voting Page</p>
          <h1 className="mt-2 text-3xl font-bold text-ink-950 dark:text-white">Cast Your Vote</h1>
        </div>
        {status ? <StatusBadge open={status.isOpen} /> : null}
      </div>

      <div className="panel p-5">
        <form onSubmit={verifyStudent} className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <label className="label" htmlFor="studentId">
              Student ID
            </label>
            <div className="relative mt-2">
              <IdCard className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
              <input
                id="studentId"
                className="field pl-11"
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
                placeholder="Enter your registered Student ID"
                disabled={loading || success}
                required
              />
            </div>
          </div>
          <Button type="submit" disabled={loading || checkingStatus || success || !studentId.trim()}>
            {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : <Send className="h-4 w-4" />}
            Verify Student ID
          </Button>
        </form>
        <div className="mt-4 space-y-3">
          {checkingStatus ? <Loading label="Loading election status" /> : null}
          {error ? <Alert type="error">{error}</Alert> : null}
          {message ? <Alert type={success ? "success" : "info"}>{message}</Alert> : null}
        </div>
      </div>

      {success ? (
        <div className="mt-8 panel p-8 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-civic-600" />
          <h2 className="mt-4 text-2xl font-bold text-ink-950 dark:text-white">Vote Recorded</h2>
          <p className="mt-2 text-ink-600 dark:text-ink-300">Thank you. Your vote has been successfully recorded.</p>
        </div>
      ) : null}

      {student && candidates.length > 0 ? (
        <div className="mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-ink-950 dark:text-white">Candidates</h2>
            <p className="text-sm text-ink-500 dark:text-ink-400">
              Verified for {student.name}, {student.department}, Year {student.year}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {candidates.map((candidate) => (
              <article key={candidate.id} className="panel overflow-hidden">
                <img src={candidate.photoUrl} alt={candidate.name} className="h-52 w-full object-cover" />
                <div className="p-5">
                  <p className="text-sm font-semibold text-civic-700 dark:text-civic-300">{candidate.position}</p>
                  <h3 className="mt-1 text-xl font-bold text-ink-950 dark:text-white">{candidate.name}</h3>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-ink-600 dark:text-ink-300">
                    {candidate.shortDescription}
                  </p>
                  <Button type="button" className="mt-5 w-full" onClick={() => setSelectedCandidate(candidate)}>
                    <Vote className="h-4 w-4" />
                    Vote
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      <Modal
        open={Boolean(selectedCandidate)}
        title="Confirm Your Vote"
        confirmLabel="Yes, Cast Vote"
        onClose={() => setSelectedCandidate(null)}
        onConfirm={castVote}
        loading={loading}
      >
        Are you sure you want to vote for this candidate?
        <span className="mt-3 block font-semibold text-ink-900 dark:text-white">{selectedCandidate?.name}</span>
      </Modal>
    </section>
  );
};
