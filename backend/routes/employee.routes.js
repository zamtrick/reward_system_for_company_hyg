import express from "express";
import Employee from "../models/Employee.js";
import bcrypt from "bcrypt";

const router = express.Router();

// CREATE Employee
router.post("/create", async (req, res) => {
  try {
    const {
      employee_id,
      department,
      position,
      email,
      phone_number,
      location,
      date_join,
      employment_type,
      password,
    } = req.body;

    // Check if email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const employee = new Employee({
      employee_id,
      department,
      position,
      email,
      phone_number,
      location,
      date_join,
      employment_type,
      password: hashedPassword,
    });

    await employee.save();

    res
      .status(201)
      .json({ message: "Employee created successfully", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET All Employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().select("-password");
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET Single Employee by ID
router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).select("-password");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE Employee
router.put("/:id", async (req, res) => {
  try {
    const updatedData = req.body;

    // If password is updated, hash it
    if (updatedData.password) {
      updatedData.password = await bcrypt.hash(updatedData.password, 10);
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true },
    ).select("-password");

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee updated", employee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE Employee
router.delete("/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
