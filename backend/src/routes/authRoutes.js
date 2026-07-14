import { Router } from "express";
import { getCurrentAdmin, loginAdmin } from "../controllers/authController.js";
import { authenticateAdmin } from "../middleware/auth.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.post("/login", asyncHandler(loginAdmin));
router.get("/me", authenticateAdmin, asyncHandler(getCurrentAdmin));

export default router;
