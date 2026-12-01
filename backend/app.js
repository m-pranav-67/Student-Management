import express from 'express';
import helmet from 'helmet';
import errorHandler from './middleware/errorHandler.js';
import studentRouter from './route/studentRouter.js';
import cors from 'cors';

const app = express();
app.use(cors());

app.use(express.json()) 
app.use(helmet())
app.use("/api/students", studentRouter)

app.get('/api/student',(req,res)=>{
    res.json({message:"Student API Route"})
});
app.get('/api/test',(req,res,next)=>{
    next(new Error("Internal Server Error(Demo)"))
})
app.use(errorHandler)
export default app;