import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_BACKEND_URL;
if (!apiBaseUrl) {
  throw new Error("VITE_BACKEND_URL must be set");
}

const API = axios.create({
  baseURL: apiBaseUrl
});

// Upload PDF
export const uploadPDF = (file) => {

  const formData = new FormData();

  formData.append("file", file);

  return API.post("/upload", formData);

};

// Ask question
export const askQuestion = (question, documentId) => {

  return API.post("/ask", {
    question,
    documentId
  });

};