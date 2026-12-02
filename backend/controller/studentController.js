import Student from '../model/Student.js'
import { uploadToCloudinary } from '../utils/uploadToCloudinary.js'
import bcrypt from 'bcrypt'

export const registerStudent = async (req, res, next) => {
    try {const hashedPassword = await bcrypt.hash(req.body.password, 10);
         const student = await Student.create({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            age: req.body.age,
            password: hashedPassword,
            role: "student"});
        res.status(201).json({ message: "Student registered successfully", student });
    } catch (error) {
        next(error);
    }
};

export const getAllStudents = async (req, res, next) => {
    try {const students = await Student.find();
        res.status(200).json(students);
    } catch (error) { 
        next(error);
    }
}

export const createStudent = async (req, res, next) => {
   try{
        let imageUrl = '';
        let imagePublicId = '';
        if(req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;}
        else{return res.status(400).json({message:"No file uploaded"})}
        const student = await Student.create({
                name: req.body.name,
                email: req.body.email,
                department: req.body.department,
                age: req.body.age,
                imageurl: imageUrl,
                impagePublicId: imagePublicId})
        res.status(201).json({message:"Student created successfully",student})
        if(!student){return res.status(400).json({message:"Student not created"})}
    }catch(error){next(error)}
}
export const getStudentById = async (req, res, next) => {
    try {const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const updateStudentById = async (req, res, next) => {
    try {const student = await Student.findByIdAndUpdate(req.params.id, req.body,{new:true,runvalidators:true});
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (error) {
        next(error);
    }
}

export const deleteStudentById = async (req, res, next) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        next(error);
    }
}

