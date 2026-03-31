import { Router } from "express";
import { getSettings, updateSettings } from "../controllers/settingsController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getSettings);
router.patch("/", protect, requireRole("admin"), updateSettings);

export default router;
