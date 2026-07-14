import { Router } from "express";
import { listCandidates } from "../controllers/candidateController.js";
import { getElectionStatus } from "../controllers/electionController.js";
import { castVote, verifyStudent } from "../controllers/voteController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.get("/election/status", asyncHandler(getElectionStatus));
router.get("/candidates", asyncHandler(listCandidates));
router.post("/vote/verify", asyncHandler(verifyStudent));
router.post("/vote/cast", asyncHandler(castVote));

export default router;
