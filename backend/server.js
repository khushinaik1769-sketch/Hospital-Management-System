
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const patientRoutes = require("./routes/patientRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Validate route exports before starting
const routes = [
  ["Auth", authRoutes],
  ["Patients", patientRoutes],
  ["Doctors", doctorRoutes],
  ["Appointments", appointmentRoutes],
  ["Departments", departmentRoutes],
  ["Dashboard", dashboardRoutes],
];

for (const [name, route] of routes) {
  if (typeof route !== "function") {
    console.error(
      `ERROR: ${name} route is not exported correctly. Check its routes file.`
    );
    process.exit(1);
  }
}

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API v1 routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/patients", patientRoutes);
app.use("/api/v1/doctors", doctorRoutes);
app.use("/api/v1/appointments", appointmentRoutes);
app.use("/api/v1/departments", departmentRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);

// Root test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hospital Management API is running",
  });
});

// API version test route
app.get("/api/v1", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hospital Management API v1",
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }
};

startServer();
