import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employee_id: {
      type: String,
      required: true,
      unique: true,
    },
    department: {
      type: String,
      required: true,
      enum: ["HR Department", "IT Department", "Inventory", "Accounting", "Maintenance", "Managerial", "Operational", "Logistics"],
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    position: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone_number: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    date_join: {
      type: Date,
      default: Date.now,
    },
    employment_type: {
      type: String,
      required: true,
      enum: ["Full Time", "Part-Time"],
    },
    points: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

// ✅ Check if the model already exists before creating it
const Employee =
  mongoose.models.Employee || mongoose.model("Employee", employeeSchema);

export default Employee;
