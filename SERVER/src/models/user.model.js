import mongoose from "mongoose"


const userSchema=new mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phonenumber:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        default:"student",
        enum:["student","recruiter"]
    },
    profile:{
        bio:{
            type:String
        },
        skills:[{
            type:String
        }],
        resume:{
            type:String
        },
        resumeOriginalname:{
            type:String
        },
        company:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"company"

        },
        profilephoto:{
            type:String,
            default:""
        }
    }

},{timestamps:true})

const userModel=mongoose.model("user",userSchema)


export default userModel;
