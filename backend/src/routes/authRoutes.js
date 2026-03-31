import { Router } from "express";
import { getMe, login, registerStudent } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", registerStudent);
router.post("/login", login);
router.get("/me", protect, getMe);

export default router;
