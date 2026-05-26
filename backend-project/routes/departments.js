const express = require("express");
const router = express.Router();
const Department = require("../models/Department");
const { isAuthenticated } = require("../middleware/auth");

// POST /api/departments - Create new department (INSERT)
router.post("/", isAuthenticated, async (req, res) => {
  try {
    const { DepartmentCode, DepartmentName, GrossSalary } = req.body;

    // Check if department code already exists
    const existingDept = await Department.findOne({ DepartmentCode });
    if (existingDept) {
      return res.status(400).json({ message: "Department code already exists" });
    }

    const department = new Department({
      DepartmentCode,
      DepartmentName,
      GrossSalary,
    });

    await department.save();
    res.status(201).json({ message: "Department created successfully", department });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/departments - List all departments (READ)
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const departments = await Department.find().sort({ DepartmentCode: 1 });
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
