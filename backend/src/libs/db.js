import mongoose from "mongoose";

export const connectDb = async()=>{
    try {
        const db = await mongoose.connect(process.env.MONGO_URI);
         console.log(`✅ MongoDB connected to: ${db.connection.name}`);
    } catch (error) {
        console.log("Mongodb connection failed", error);
    }
}