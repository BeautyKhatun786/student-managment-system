import express from "express";
import {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { uploadProfileImage } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getStudents);
router.post("/", authMiddleware, uploadProfileImage, createStudent);
router.get("/:id", authMiddleware, getStudentById);
router.put("/:id", authMiddleware, uploadProfileImage, updateStudent);
router.delete("/:id", authMiddleware, deleteStudent);

export default router;
