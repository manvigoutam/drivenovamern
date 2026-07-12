import User from "../models/User.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || "car-rent-dev-secret", {
        expiresIn: "7d"
    });
};

export const registerUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body
        if(!name || !email || !password){
            return res.status(400).json({message:"Name, email and password are required"})
        }
        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(409).json({message:"User already exists"})
        }
        const hashPassword=await bcrypt.hash(password,10)
        const user=await User.create({
            name,
            email,
            password:hashPassword,
            role:"user"
        })
        const token=createToken(user._id)
        if(req.session){
            req.session.user={id:user._id,email:user.email,role:user.role}
            req.session.token=token
        }
        res.json({
            message:"User registered successfully",
            token,
            user:{id:user._id,name:user.name,email:user.email,role:user.role}
        })
    }
    catch(error)
    {
        res.status(500).json({error:error.message})
    }

}
export const loginUser=async(req,res)=>{
    try{
        const {email,password}=req.body
        if(!email || !password){
            return res.status(400).json({message:"Email and password are required"})
        }
        const user=await User.findOne({email})
        if(!user){
            return res.status(404).json({message:"New user! Please register first"})
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(401).json({message:"Invalid credentials"})
        }
        const token=createToken(user._id)
        if(req.session){
            req.session.user={
                id:user._id,
                email:user.email,
                role:user.role
            }
            req.session.token=token
        }
        res.json({
            message:"Logged in successfully",
            token,
            user:{id:user._id,name:user.name,email:user.email,role:user.role}
        })
    }
    catch(error){
        res.status(500).json({error:error.message})
    }
}

export const getCurrentUser=async(req,res)=>{
    res.json({user:req.user})
}

export const logoutUser=(req,res)=>{
    if(!req.session){
        return res.json({message:"Logged out successfully"})
    }

    req.session.destroy(()=>{
        res.clearCookie("connect.sid")
        res.json({message:"Logged out successfully"})
    })
}
