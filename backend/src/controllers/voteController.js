import prisma from "../config/prisma.js";
import { castVoteSchema, studentIdSchema } from "../validators/schemas.js";
import { ApiError } from "../middleware/errorHandler.js";

const getOpenElectionOrThrow = async (client = prisma) => {
  const setting = await client.electionSetting.upsert({
    where: { id: "global" },
    update: {},
    create: { id: "global", title: "Student Council Election", isOpen: false }
  });

  if (!setting.isOpen) {
    throw new ApiError(403, "Voting is closed.", "VOTING_CLOSED");
  }

  return setting;
};

export const verifyStudent = async (req, res) => {
  const { studentId } = studentIdSchema.parse(req.body);

  await getOpenElectionOrThrow();

  const student = await prisma.student.findUnique({
    where: { studentId },
    include: { vote: true }
  });

  if (!student) {
    throw new ApiError(404, "Invalid Student ID.", "STUDENT_INVALID");
  }

  if (student.hasVoted || student.vote) {
    throw new ApiError(409, "This Student ID has already voted.", "STUDENT_ALREADY_VOTED");
  }

  const candidates = await prisma.candidate.findMany({
    orderBy: [{ position: "asc" }, { name: "asc" }]
  });

  if (candidates.length === 0) {
    throw new ApiError(404, "No candidates are available.", "NO_CANDIDATES");
  }

  res.json({
    student: {
      studentId: student.studentId,
      name: student.name,
      department: student.department,
      year: student.year
    },
    candidates
  });
};

export const castVote = async (req, res) => {
  const { studentId, candidateId } = castVoteSchema.parse(req.body);

  try {
    const vote = await prisma.$transaction(async (tx) => {
      await getOpenElectionOrThrow(tx);

      const student = await tx.student.findUnique({
        where: { studentId }
      });

      if (!student) {
        throw new ApiError(404, "Invalid Student ID.", "STUDENT_INVALID");
      }

      if (student.hasVoted) {
        throw new ApiError(409, "This Student ID has already voted.", "STUDENT_ALREADY_VOTED");
      }

      const candidate = await tx.candidate.findUnique({
        where: { id: candidateId }
      });

      if (!candidate) {
        throw new ApiError(404, "Candidate not found.", "CANDIDATE_NOT_FOUND");
      }

      const createdVote = await tx.vote.create({
        data: {
          studentId: student.id,
          candidateId: candidate.id
        }
      });

      await tx.student.update({
        where: { id: student.id },
        data: { hasVoted: true }
      });

      return createdVote;
    });

    res.status(201).json({
      message: "Thank you. Your vote has been successfully recorded.",
      voteId: vote.id
    });
  } catch (error) {
    if (error.code === "P2002") {
      throw new ApiError(409, "This Student ID has already voted.", "STUDENT_ALREADY_VOTED");
    }

    throw error;
  }
};
