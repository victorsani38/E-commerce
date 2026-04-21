import mongoose from "mongoose";

export const connectDb = async() => {
    try{
    const uri = process.env.NODE_ENV === "production"?
                process.env.MONGO_ATLAS_URI:
                process.env.MONGO_LOCAL_URI
    
                const conn = await mongoose.connect(uri)
                console.log(`db connected: ${conn.connection.host}`);
                
    }catch(err){
    console.error("error connecting to db", err)
    process.exit(1)
    }
}