import prisma from "../config/prisma.js";
import { toCsv } from "../utils/csv.js";

const buildResults = async () => {
  const [totalVotes, candidates, voters] = await prisma.$transaction([
    prisma.vote.count(),
    prisma.candidate.findMany({
      orderBy: [{ position: "asc" }, { name: "asc" }],
      include: {
        _count: {
          select: { votes: true }
        }
      }
    }),
    prisma.student.findMany({
      where: { hasVoted: true },
      orderBy: { updatedAt: "desc" },
      select: {
        studentId: true,
        name: true,
        department: true,
        year: true,
        vote: {
          select: {
            createdAt: true,
            candidate: {
              select: {
                name: true,
                position: true
              }
            }
          }
        }
      }
    })
  ]);

  const candidateResults = candidates.map((candidate) => {
    const votes = candidate._count.votes;
    return {
      id: candidate.id,
      name: candidate.name,
      position: candidate.position,
      photoUrl: candidate.photoUrl,
      shortDescription: candidate.shortDescription,
      votes,
      percentage: totalVotes === 0 ? 0 : Number(((votes / totalVotes) * 100).toFixed(2))
    };
  });

  const highestVotes = candidateResults.reduce((highest, candidate) => Math.max(highest, candidate.votes), 0);
  const winners =
    highestVotes === 0 ? [] : candidateResults.filter((candidate) => candidate.votes === highestVotes);

  return {
    totalVotes,
    candidates: candidateResults,
    winner: winners.length === 1 ? winners[0] : null,
    winners,
    voters: voters.map((student) => ({
      studentId: student.studentId,
      name: student.name,
      department: student.department,
      year: student.year,
      votedAt: student.vote?.createdAt,
      candidateName: student.vote?.candidate?.name,
      candidatePosition: student.vote?.candidate?.position
    }))
  };
};

export const getResults = async (_req, res) => {
  res.json(await buildResults());
};

export const exportResults = async (_req, res) => {
  const results = await buildResults();
  const rows = results.candidates.map((candidate) => ({
    Position: candidate.position,
    Candidate: candidate.name,
    Votes: candidate.votes,
    Percentage: candidate.percentage
  }));

  const csv = toCsv(["Position", "Candidate", "Votes", "Percentage"], rows);

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=\"student-voting-results.csv\"");
  res.send(csv);
};
