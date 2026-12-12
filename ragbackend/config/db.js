import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;
        if (!mongoURI) {
            throw new Error("MONGO_URI is not configured");
        }
        console.log("Connecting to MongoDB...");
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected");
    }catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);}
}

export default connectDB;