import User from "../models/authModel.js"
import bcrypt from "bcryptjs"
import { generateToken, setCookies } from "../utils/generateJwtToken.js"
import { redis } from "../../lib/redis.js"
import jwt from "jsonwebtoken"



const storeRefreshToken = async(userId, refreshToken) => {
    await redis.set(`refresh_token: ${userId}`, refreshToken, "EX", 24 * 60*60*1000)
}

export const signUp = async(req, res) => {
    const {name, email, password} = req.body
    try{
    if(!name || !email || !password){
    return res.status(400).json({success:false, message:"fill in all fields"})
    }
    if(password.length < 6){
     return res.status(400).json({success:false, message:"password must not be less tha 6 characters"})
    }
    const userExist = await User.findOne({email})
    if(userExist){
    return res.status(400).json({success:false, message:"there is an existing user associated to this account"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({
        name,
        email,
        password:hashedPassword
    })

    await user.save()
    const {accessToken, refreshToken} = generateToken(user._id)
    await storeRefreshToken(user._id, refreshToken)
    setCookies(res, accessToken, refreshToken)

    return res.status(201).json({success:true, message:"new user created",
        user:{...user._doc, password:undefined}
    })

    }
    catch(error){
    console.log("unable to create new user", error.message);
    return res.status(500).json({success:false, message:"internal server error"})
    }
}

export const login = async(req, res) => {
    const {email, password} = req.body
    try{
    if(!email || !password){
    return res.status(400).json({success:false, message:"fill in all fields"})
    }
    const user = await User.findOne({email})
    if(!user){ 
    return res.status(401).json({success:false, message:"invalid credentials"})
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
    return res.status(401).json({success:false, message:"invalid credentials"})
    }

    const {accessToken, refreshToken} = generateToken(user._id)
    await storeRefreshToken(user._id, refreshToken)
    setCookies(res, accessToken, refreshToken)
    
    return res.status(200).json({success:true, message:"user login successfully",
        user:{...user._doc, password:undefined}
    })
    }
    catch(error){
    console.log("unable to login user", error.message);
    return res.status(500).json({success:false, message:"internal server error"})
    }
}
export const logout = async(req, res) => {
    try{
    const refreshToken = req.cookies.refreshToken
    if(refreshToken){
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET)
    await redis.del(`refresh_token: ${decoded.userId}`)
    }
    res.clearCookie("accessToken")
    res.clearCookie("refreshToken")
    return res.status(200).json({success:true, message:"user logout successfully"})

    }
    catch(error){
    console.log("unable to create new user", error.message);
    return res.status(500).json({success:false, message:"internal server error"})
    }
}