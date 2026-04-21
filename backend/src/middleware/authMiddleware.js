import jwt from "jsonwebtoken";
import User from "../models/authModel.js";

export const protect = async(req, res, next) => {
    const token = req.cookies.accessToken
    try{
    if(!token){
     return res.status(401).json({success:false, message:"user not authorized"})
    }

    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    if(!decoded){
     return res.status(401).json({success:false, message:"invalid token"})
    }
    const user = await User.findById(decoded.userId).select("-password")
    if(!user){
     return res.status(401).json({success:false, message:"user not found"})
    }
    
    req.user = user 
    next()
    }
    catch(error){
    console.log("middleware error", error.message);
    return res.status(500).json({success:false, message:"internal server error"})
    }
}

export const adminRoute = (req, res, next) => {
    if(req.user && req.user.role === "admin"){
        next()
    }else{
    return res.status(403).json({success:false, message:"Access denied, admin-only"})
    }
    
}