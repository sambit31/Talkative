import express from "express";
import dotenv from "dotenv";
import cookieparser from "cookie-parser";
import cors from "cors";


import { connectDb } from "./libs/db.js";
import authRoutes from "./routes/auth.routes.js";
import MessageRoutes from "./routes/messages.routes.js";
import {app,server,io} from "./libs/socket.js";


dotenv.config();

const PORT=process.env.PORT || 5001;

 
app.use(express.json());
app.use(cookieparser());
app.use(cors({
    origin:["http://localhost:5173"],
    credentials:true
}))

//routes
app.use("/api/auth",authRoutes);
app.use("/api/messages", MessageRoutes)

server.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDb();

})