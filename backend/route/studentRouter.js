import express from "express";
import { getAllStudents, createStudent, getStudentById, updateStudentById, deleteStudentById } from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/",getAllStudents)
router.post("/",validateSchema,createStudent)
router.get("/:id",getStudentById)
router.put("/:id",validateSchema,updateStudentById)
router.delete("/:id",deleteStudentById)

export default router;