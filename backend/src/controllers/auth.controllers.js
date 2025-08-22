import bcrypt from "bcryptjs";

import User from "../models/user.model.js";
import { generateToken } from "../utils/utils.js";
import cloudinary from "../libs/cloudinary.js";


export const signup = async (req, res) => {
    const {email,fullName,password} = req.body;
    try {
        // Validation part
        if(!email.includes("@")) return res.status(400).json({message:"Invalid email format"})
        if(!fullName || !email || !password) return res.status(400).json({message:"All fields are required"})
        if(password.length < 6) return res.status(400).json({message:"Password length is too short"})

        // Check if user already exists
        const user = await User.findOne({email})
        if(user) return res.status(400).json({message:"User already exists"})

        // Hash the password and create user    
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user in the database
        const newUser = await User.create({email,fullName,password:hashedPassword});

        // Generate JWT token
        if(newUser){
           generateToken(newUser._id, res);
           await newUser.save();
           res.status(201).json({_id:newUser._id, email:newUser.email, fullName:newUser.fullName, profilepic:newUser.profilepic});
        }else{
            res.status(400).json({message:"Invalid user data"});
        }
    } catch (error) {
        res.status(500).json({message:"Internal server error"})
    }
}

export const login = async (req, res) => {
    const {email,password} = req.body;
    try {
        //find user by email
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message:"User does not exist"});
        //check if password is correct(hashed password)
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return res.status(400).json({message:"Invalid credentials"});
        // Generate JWT token
        // If user exists and password is correct, generate token and send response
        generateToken(user._id, res);//sets cookie with JWT token
        res.status(200).json({_id:user._id, email:user.email, fullName:user.fullName, profilepic:user.profilepic,});
    } catch (error) {
        console.log("Error in login:", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}

export const logout = async (req, res) => {
    try {
        res.cookie("jwt","",{maxAge:0});
        res.status(200).json({message:"Logged out successfully"});
    } catch (error) {
        console.log("Error in logout controller:",error.messgae);
        res.status(500).json({message:"Internal server error"});
    }
}

export const updateProfile = async (req, res) => {
    try {
        const {profilepic} = req.body;
        const userId = req.user._id;
        if (!profilepic) return res.status(400).json({message:"Profile picture is required"});
        // Upload image to Cloudinary
        const uploadResponse = await cloudinary.uploader.upload(profilepic);
        const updatedUser = await User.findByIdAndUpdate(userId, {profilepic: uploadResponse.secure_url}, {new: true});
        res.status(200).json({message:"Profile updated successfully", user: updatedUser});
    } catch (error) {
        console.log("Error in updateProfile controller:", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}

export const checkAuth = async(req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        console.log("Error in checkAuth controller:", error.message);
        res.status(500).json({message:"Internal server error"});
    }
}