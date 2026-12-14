import userModel from "../models/user.model.js"
import bcrypt from "bcryptjs"
 const register=async(req,res)=>{
    try{
        const {fullname,email,phonenumber,password,role}=req.body

        if(!fullname|| !email || !phonenumber || !password || !role){
            return res.status(400).json({
                message:"missing required field",
                success:false
            })
        } 
        const isAlreadyExist=await userModel.findOne({email})
        if(isAlreadyExist){
            return res.status(400).json({
                message:"email already exists",
                success:false
            })
        }

        const hashPassword=await bcrypt.hash(password,10)

        const user= await userModel.create({
            fullname,email,phonenumber,password:hashPassword,role
        })

        

    }catch(error){

    }
 }

