import axios from "axios"

const API_URL="http://localhost:5000/api/students"

export const getAllStudents=async()=>{
    try{const response=await axios.get(API_URL,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot fetch students")}}

export const createStudent=async(studentData)=>{
    try{const response=await axios.post(API_URL,studentData,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error(error.response?.data?.message || "Cannot create student")}}

export const getStudentById=async(id)=>{
    try{const response=await axios.get(`${API_URL}/${id}`,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot fetch student by ID")}}

export const updateStudentById=async(id,studentData)=>{
    try{const response=await axios.put(`${API_URL}/${id}`,studentData,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot update student by ID")}}

export const deleteStudentById=async(id)=>{
    try{const response=await axios.delete(`${API_URL}/${id}`,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot delete student by ID")}}

export const registerStudent=async(studentData)=>{
    try{const response=await axios.post(`${API_URL}/register`,studentData)
        return response.data}
    catch(error) {throw new Error("Cannot register student")}}

export const loginStudent=async(data)=>{
    try{const response=await axios.post(`${API_URL}/login`,data,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot login student")}}

export const getProfile=async()=>{
    try{const response=await axios.get(`${API_URL}/profile`,{withCredentials:true})
        return response.data}
    catch(error) {throw new Error("Cannot fetch profile")}}

export const askAi=async(question)=>{
    try{const response=await axios.post(`${API_URL}/ai`,{question})
        return response.data}
    catch(error) {throw new Error(error.response?.data?.message || "Cannot get AI response")}}