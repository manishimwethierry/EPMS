const express = require("express");
const session = require("express-session");
const cors = require("cors");
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/auth");
const employeeRoutes = require("./routes/employees");
const departmentRoutes = require("./routes/departments");
const salaryRoutes = require("./routes/salaries");
const reportRoutes = require("./routes/reports");

const app = express();
const PORT = 5001;

// Connect to MongoDB
connectDB();

// Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration - allow frontend to communicate with backend
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "smartpark-epms-secret-key-2025",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // set to true in production with HTTPS
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/salaries", salaryRoutes);
app.use("/api/reports", reportRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "SmartPark Employee Payroll Management System (EPMS) API",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      employees: "/api/employees",
      departments: "/api/departments",
      salaries: "/api/salaries",
      reports: "/api/reports",
    },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 EPMS Backend Server running on http://localhost:${PORT}`);
  console.log(`📊 API Endpoints:`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   POST   /api/auth/logout`);
  console.log(`   GET    /api/auth/check`);
  console.log(`   GET    /api/employees`);
  console.log(`   POST   /api/employees`);
  console.log(`   GET    /api/departments`);
  console.log(`   POST   /api/departments`);
  console.log(`   GET    /api/salaries`);
  console.log(`   POST   /api/salaries`);
  console.log(`   PUT    /api/salaries/:id`);
  console.log(`   DELETE /api/salaries/:id`);
  console.log(`   GET    /api/reports/monthly-payroll`);
});
