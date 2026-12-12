import {PDFParse} from "pdf-parse"
import mongoose from "mongoose"
import Document from "../models/Document.js"
import Chunk from "../models/Chunk.js"
import { createEmbedding,generateAnswer } from "../services/geminiService.js"


const splitText = (text) => {
    const words = text.split(/\s+/)
    const chunks = []
    for (let i = 0; i<words.length; i+=150){
        chunks.push(words.slice(i,i+180).join(" "))
    }
    return chunks;
}

export const uploadDocument = async (req ,res)=>{
    let document;
    try{
        if(!req.file){return res.status(400).json({
            message: "Please upload pdf"})}
        if(!req.userId){ return res.status(401).json({
            message:"User Not Authenticated"})}
        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)})
        let result;
        try{result = await parser.getText()}
        finally { await parser.destroy()}
        const pdfText = result.text;
        if(!pdfText?.trim()){return res.status(400).json({
            message:"No readable text found"})}
        const textChunks = splitText(pdfText)
        document = await Document.create({
            userId:req.userId,
            fileName:req.file.originalname})
        const chunkDocuments=[]
        for (const text of textChunks){
            const embedding = await createEmbedding(text,"RETRIEVAL_DOCUMENT")
            chunkDocuments.push({
                documentId:document._id,
                text,embedding})}
        await Chunk.insertMany(chunkDocuments)
        res.status(201).json({
            message:"PDF uploaded successfully",
            documentId:document._id,
            fileName:document.fileName,
            totalChunks:chunkDocuments.length})
    }catch(error){
        if(document){
            await Chunk.deleteMany({
                documentId:document._id})
            await Document.findByIdAndDelete(document._id)}
        return res.status(500).json({
            message:error.message})}
}

export const askQuestion = async (req,res) =>{
    try{
        const {question,documentId} = req.body
        if(!question?.trim()|| !documentId){
            return res.status(400).json({
                message:"Question and Document ID required"})}
    }catch(error){
        
    }
}