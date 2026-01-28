import express from "express"
const router = express.Router()
import Admin from "../models/Admin"
import bcrypt from "bcrypt"


router.post("/", async (req, res) => {
    try{
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({success: false, message: "All inputs are required"})
        }
        const  saltRounds = 10
        const hashPass = await bcrypt.hash(password, saltRounds)  

        const admin =   await Admin.create({email, password: hashPass
        })
        res.status(200).json({success: true, message: "Admin created successfully", data: admin})
    }catch(err){
        res.status(500).json({success: false, message: err.message})
        console.log(err.message)
    }
}  )


router.get('/',  async (req, res) => {
    try{
        const admin = await Admin.find()
        res.status(200).json({success: true, message: "Fetched all admins", data: admin})
    }catch(err){
        res.status(500).json({success: false, message: err.message})
    }
})


export default router