import dotenv from "dotenv"; dotenv.config();
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDb } from "./lib/config.js";
import authRoute from "./src/routes/authRoute.js"
import productRoute from "./src/routes/productRoute.js";
import cartRoute from "./src/routes/cartRoute.js"

const app = express();
const  PORT = process.env.PORT || 4000 

app.use(express.json({limit:"10mb"})); 
app.use(cookieParser());
app.use(cors({origin:"http://localhost:5173", credentials:true}));

app.use("/api/auth", authRoute);
app.use("/api/products", productRoute);
app.use("/api/cart", cartRoute);

app.listen(PORT, () => {
    connectDb()
    console.log(`server is running on http://localhost:${PORT}`)
})