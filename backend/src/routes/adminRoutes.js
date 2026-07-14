import { Router } from "express";
import {
  createCandidate,
  deleteCandidate,
  listCandidates,
  updateCandidate
} from "../controllers/candidateController.js";
import { closeVoting, openVoting, resetVoting } from "../controllers/electionController.js";
import { exportResults, getResults } from "../controllers/resultsController.js";
import { addStudent, deleteStudent, importStudents, listStudents } from "../controllers/studentController.js";
import { authenticateAdmin } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { uploadCsv } from "../middleware/upload.js";

const router = Router();

router.use(authenticateAdmin);

router.get("/candidates", asyncHandler(listCandidates));
router.post("/candidates", asyncHandler(createCandidate));
router.put("/candidates/:id", asyncHandler(updateCandidate));
router.delete("/candidates/:id", asyncHandler(deleteCandidate));

router.get("/students", asyncHandler(listStudents));
router.post("/students", asyncHandler(addStudent));
router.delete("/students/:studentId", asyncHandler(deleteStudent));
router.post("/students/import", uploadCsv.single("file"), asyncHandler(importStudents));

router.post("/election/open", asyncHandler(openVoting));
router.post("/election/close", asyncHandler(closeVoting));
router.post("/election/reset", asyncHandler(resetVoting));

router.get("/results", asyncHandler(getResults));
router.get("/results/export", asyncHandler(exportResults));

export default router;
