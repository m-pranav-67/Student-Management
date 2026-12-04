import express from "express";
import { getAllStudents, createStudent, getStudentById, updateStudentById,registerStudent,loginStudent ,getProfile,deleteStudentById } from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/",getAllStudents)
router.post("/",upload.single("File"),validateSchema,createStudent)
router.post("/login",loginStudent)
router.post("/register",registerStudent)
router.post("")
router.get("/profile",authMiddleware,getProfile)
router.get("/:id",getStudentById)
router.put("/:id",validateSchema,updateStudentById)
router.delete("/:id",deleteStudentById)

// router.post("/upload",upload.single("file"),(req,res)=>{
//     if(!req.file){
//         return res.status(400).json({message:"No file uploaded"})
//     }
//     res.status(200).json({message:"File uploaded successfully",file:req.file})
// })

export default router;