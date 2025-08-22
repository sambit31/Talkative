import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import cloudinary from "../libs/cloudinary.js";

// Import or define getReceiverSocketId and io as needed
import { getReceiverSocket, io } from "../libs/socket.js";


export const getUsersForSidebar = async(req,res)=>{
    try {
        const LoggedInUserId = req.user._id;
        const filteredUser = await User.find({_id:{$ne:LoggedInUserId}}).select("-password");
        res.status(200).json(filteredUser);
    } catch (error) {
        console.error("Error in getUsersForSidebar:", error.message);
        res.status(500).json({error:"Internal server error"});
    }
};

export const getMessages = async(req,res)=>{
    try {
        const {id: userToChatId} = req.params;
        const myId = req.user._id;
        // Find messages between the two users
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId },
                { senderId: userToChatId, receiverId: myId }
            ]
        });
        res.status(200).json(messages);
    } catch (error) {
        console.error("Error in getMessages:", error.message);
        res.status(500).json({error:"Internal server error"});
    }
}

export const sendMessages = async(req,res)=>{
    try {
        const {text, image} = req.body;
        const {id: receiverId} = req.params;
        const senderId = req.user._id;
        let imageUrl = "";

        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl || undefined,
        });
        await newMessage.save();
        //TODO:Implement real-time message sending using WebSocket or similar
        const receiversocketId = getReceiverSocket(receiverId);
        if (receiversocketId) {
            // Send the new message to the receiver's socket
            io.to(receiversocketId).emit("newMessage", newMessage);
        }
        res.status(201).json(newMessage);

    } catch (error) {
        console.log("Error in sendMessages:", error.message);
        res.status(500).json({error:"Internal server error"});
    }
}