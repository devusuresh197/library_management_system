import { Router } from "express";
import { createBook, deleteBook, getBooks, updateBook } from "../controllers/bookController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getBooks);
router.post("/", protect, requireRole("admin"), createBook);
router.put("/:id", protect, requireRole("admin"), updateBook);
router.delete("/:id", protect, requireRole("admin"), deleteBook);

export default router;
