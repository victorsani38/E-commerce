import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
    const accessToken = jwt.sign({userId}, process.env.ACCESS_TOKEN_SECRET, {expiresIn:"15m"})
    
    const refreshToken = jwt.sign({userId},process.env.REFRESH_TOKEN_SECRET, {expiresIn:"1d"})

    return {accessToken, refreshToken}
}

export const setCookies = (res, accessToken, refreshToken) => {
 res.cookie("accessToken", accessToken, {
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:process.env.NODE_ENV === "production"?"none":"strict",
        maxAge:15 * 60 * 1000
    })

 res.cookie("refreshToken", refreshToken, {
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:process.env.NODE_ENV === "production"?"none":"strict",
        maxAge:24 * 60 * 60 * 1000
    })
}