import { Router } from "express";
import { createRequest, getRequests, updateRequest } from "../controllers/requestController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getRequests);
router.post("/", protect, createRequest);
router.patch("/:id", protect, requireRole("admin"), updateRequest);

export default router;
