import mongoose from "mongoose";
import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";
import employee_routes from "./routes/employee.routes.js";
import login_routes from "./routes/Login.routes.js";

dotenv.config();

const { PORT = 5000, DB_URI } = process.env;

const app = express();

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Routes
app.use("/employee", employee_routes);
app.use("/auth", login_routes);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello world" });
});

// MongoDB Connection + Start Server
mongoose
  .connect(DB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
