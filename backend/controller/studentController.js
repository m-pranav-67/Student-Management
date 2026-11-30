import Student from '../model/Student.js'

export const getAllStudents = async (req,res)=>{
    const students = await Student.find()
    res.json(students)}

export const createStudent = async (req,res)=>{
    const student = await Student.create(req.body) 
    res.status(201).json(student)
}

export const getStudentById = async (req,res)=>{
    const student = await Student.findById(req.params.id)
    if(!student){return(res.status(404).json({message:"Student not found"}))}
    res.status(200).json(student)}

export const updateStudentById = async(req,res)=>{
    const student = await Student.findByIdAndUpdate(req.params.id,req.body)
    if(!student){return(res.status(404).json({message:"Student not found"}))}
    res.status(201).json(student)
}

export const deleteStudentById = async(req,res)=>{
    const student = await Student.findByIdAndDelete(req.params.id)
    if(!student){return(res.status(404).json({message:"Student not found"}))}
    res.status(200).json({message:"Student deleted successfully"})
}

