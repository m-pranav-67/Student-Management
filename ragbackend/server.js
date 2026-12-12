import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import documentRoutes from "./routes/documentRoutes.js";


dotenv.config();

const app = express()

app.use(cors({origin:"http://localhost:5173",credentials:true}))
app.use(express.json())

const PORT = process.env.PORT || 5000;
app.use("/api/documents",documentRoutes)
connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);})
})