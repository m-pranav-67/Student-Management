import {GoogleGenAI} from "@google/genai"

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})

export const createEmbedding = async (text,tastType)=> {

    const response = await ai.models.embedContent({
        model:"gemini-embedding-001",
        contents:text,
        config:{taskType:tastType}})
    return response.embeddings[0].values;
}

export const generateAnswer = async (question , context)=>{

    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:`Answer using only the following document information.
        Document:${context}
        Question:${question}
        If answer is not avaiable say "Answer isn't available in the given document"`
    })
    return response.text}