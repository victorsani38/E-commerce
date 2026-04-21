import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, "Name field required"]
    },
    email:{
        type:String,
        required:[true, "email is required"],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:[true, "password is required"],
        minLength:[6, "password must not be less tha 6 characters"]
    },
    cartItems:[
        {
            quantities:{
                type:Number,
                required:true,
                default:1
            },
            products:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"product"
            }
        }
    ],
    role:{
        type:String,
        enum:["admin", "customer"],
        default:"customer"
    }
},{timestamps:true})

const User = new mongoose.model("user", UserSchema)
export default User