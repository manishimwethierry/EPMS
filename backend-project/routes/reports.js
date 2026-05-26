const express = require("express");
const router = express.Router();
const Salary = require("../models/Salary");
const Employee = require("../models/Employee");
const Department = require("../models/Department");
const { isAuthenticated } = require("../middleware/auth");

// GET /api/reports/monthly-payroll - Generate monthly payroll report
router.get("/monthly-payroll", isAuthenticated, async (req, res) => {
  try {
    const { month } = req.query;

    let filter = {};
    if (month) {
      filter.month = month;
    }

    const salaries = await Salary.find(filter);

    // Build the report by joining with Employee and Department data
    const report = [];

    for (const salary of salaries) {
      const employee = await Employee.findOne({
        employeeNumber: salary.employeeNumber,
      });

      if (employee) {
        const department = await Department.findOne({
          DepartmentCode: employee.DepartmentCode,
        });

        report.push({
          FirstName: employee.FirstName,
          LastName: employee.LastName,
          Position: employee.Position,
          Department: department ? department.DepartmentName : "N/A",
          DepartmentCode: employee.DepartmentCode,
          NetSalary: salary.NetSalary,
          GrossSalary: salary.GrossSalary,
          TotalDeduction: salary.TotalDeduction,
          month: salary.month,
        });
      }
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
