import { Router } from "express";
import { getAdminDashboard, getStudentDashboard } from "../controllers/dashboardController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/student", protect, requireRole("student"), getStudentDashboard);
router.get("/admin", protect, requireRole("admin"), getAdminDashboard);

export default router;
