import prisma from "../config/prisma.js";
import { candidateCreateSchema, candidateUpdateSchema, paramsIdSchema } from "../validators/schemas.js";
import { ApiError } from "../middleware/errorHandler.js";

export const listCandidates = async (_req, res) => {
  const candidates = await prisma.candidate.findMany({
    orderBy: [{ position: "asc" }, { name: "asc" }]
  });

  res.json({ candidates });
};

export const createCandidate = async (req, res) => {
  const data = candidateCreateSchema.parse(req.body);
  const candidate = await prisma.candidate.create({ data });

  res.status(201).json({
    message: "Candidate added successfully.",
    candidate
  });
};

export const updateCandidate = async (req, res) => {
  const { id } = paramsIdSchema.parse(req.params);
  const data = candidateUpdateSchema.parse(req.body);

  const candidate = await prisma.candidate
    .update({
      where: { id },
      data
    })
    .catch((error) => {
      if (error.code === "P2025") {
        throw new ApiError(404, "Candidate not found.", "CANDIDATE_NOT_FOUND");
      }
      throw error;
    });

  res.json({
    message: "Candidate updated successfully.",
    candidate
  });
};

export const deleteCandidate = async (req, res) => {
  const { id } = paramsIdSchema.parse(req.params);

  await prisma.candidate
    .delete({
      where: { id }
    })
    .catch((error) => {
      if (error.code === "P2025") {
        throw new ApiError(404, "Candidate not found.", "CANDIDATE_NOT_FOUND");
      }
      if (error.code === "P2003") {
        throw new ApiError(
          409,
          "This candidate has votes and cannot be deleted until voting is reset.",
          "CANDIDATE_HAS_VOTES"
        );
      }
      throw error;
    });

  res.json({ message: "Candidate deleted successfully." });
};
