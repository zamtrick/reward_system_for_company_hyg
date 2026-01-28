import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"; // or "bcryptjs"
import Employee from "../models/Employee.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1️⃣ Find employee by email
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 2️⃣ Compare password directly with bcrypt
    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3️⃣ Generate JWT token
    const token = jwt.sign(
      { id: employee._id, email: employee.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    // 4️⃣ Return employee info + token
    res.status(200).json({
      message: "Login successful",
      token,
      employee: {
        id: employee._id,
        employee_id: employee.employee_id,
        email: employee.email,
        department: employee.department,
        position: employee.position,
        points: employee.points,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
