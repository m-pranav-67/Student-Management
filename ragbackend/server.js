import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";


dotenv.config();

const app = express()

app.use(cors({origin:"http://localhost:5173",credentials:true}))

const PORT = process.env.PORT || 5000;

connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);})
})