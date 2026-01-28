import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    email: {
        type: true,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: true,
        required: true,
        minlenth: 8
    }
})

const Admin = mongoose.model("Admin", adminSchema)
export default Admin