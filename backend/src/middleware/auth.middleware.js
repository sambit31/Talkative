import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async (req,res,next)=>{
    try {
        //Reads the jwt cookie from the browser.
        //This cookie was set during login.
        const token = req.cookies.jwt;
        //If there's no token in the cookie, the user is not logged in → block access.
        if(!token) return res.status(401).json({message:"unauthorized - No Token Provided"});
        //Checks if the token is valid and not expired using the secret key.
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        if(!decoded) return res.status(401).json({message:"Unauthorized - Invalid Token"});
        //Finds the user using ID from token.select("-password") means: don’t return the password field (for safety).
        const user = await User.findById(decoded._id).select("-password");
        if(!user) return res.status(401).json({message:"Unauthorized - User not found"});
        //Now that everything is valid, attach the user to req.user.
        req.user = user;
        next();
    } catch (error) {
        console.error("Error in auth middleware:", error.message);
        res.status(500).json({message:"Internal server error"});
    }
} 