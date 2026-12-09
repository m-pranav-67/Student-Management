import dns from "node:dns";
dns.setServers(["8.8.8.8","8.8.4.4"]);


import express from 'express';
import helmet from 'helmet';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';


const allowedOrigins = [
  "http://localhost:5173",
  "https://student-management-eight-ruby.vercel.app",
  process.env.CLIENT_URL,
].filter(Boolean);

const app = express();
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.use(express.json()) 
app.use(helmet())
app.use(cookieParser())
app.use("/api/students", studentRouter)

app.get('/api/student',(req,res)=>{
    res.json({message:"Student API Route"})
});
app.get('/api/test',(req,res,next)=>{
    next(new Error("Internal Server Error(Demo)"))
})

app.get("/health",(req,res)=>{
    res.status(200).json({status:"healthy"}) 
})

app.use(errorHandler)
export default app;