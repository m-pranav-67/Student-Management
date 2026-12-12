import mongoose from "mongoose";

const connectDB = async () => {
    try {const mongoURI = process.env.MONGO_URI;
        console.log("Connecting to MongoDB...");
    }catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);}
}

export default connectDB;