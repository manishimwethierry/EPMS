const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");
const { isAuthenticated } = require("../middleware/auth");

// POST /api/employees - Create new employee (INSERT)
router.post("/", isAuthenticated, async (req, res) => {
  try {
    const {
      employeeNumber,
      FirstName,
      LastName,
      Position,
      Address,
      Telephone,
      Gender,
      hiredDate,
      DepartmentCode,
    } = req.body;

    // Check if employee number already exists
    const existingEmployee = await Employee.findOne({ employeeNumber });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee number already exists" });
    }

    const employee = new Employee({
      employeeNumber,
      FirstName,
      LastName,
      Position,
      Address,
      Telephone,
      Gender,
      hiredDate,
      DepartmentCode,
    });

    await employee.save();
    res.status(201).json({ message: "Employee created successfully", employee });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/employees - List all employees (READ)
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
