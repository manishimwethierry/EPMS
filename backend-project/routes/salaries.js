const express = require("express");
const router = express.Router();
const Salary = require("../models/Salary");
const { isAuthenticated } = require("../middleware/auth");

// POST /api/salaries - Create salary record (INSERT)
router.post("/", isAuthenticated, async (req, res) => {
  try {
    const { employeeNumber, GrossSalary, TotalDeduction, month } = req.body;

    const salary = new Salary({
      employeeNumber,
      GrossSalary,
      TotalDeduction,
      NetSalary: GrossSalary - TotalDeduction,
      month,
    });

    await salary.save();
    res.status(201).json({ message: "Salary record created successfully", salary });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/salaries - List all salary records (READ)
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const salaries = await Salary.find().sort({ createdAt: -1 });
    res.json(salaries);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// PUT /api/salaries/:id - Update salary record (UPDATE)
router.put("/:id", isAuthenticated, async (req, res) => {
  try {
    const { employeeNumber, GrossSalary, TotalDeduction, month } = req.body;

    const updatedSalary = await Salary.findByIdAndUpdate(
      req.params.id,
      {
        employeeNumber,
        GrossSalary,
        TotalDeduction,
        NetSalary: GrossSalary - TotalDeduction,
        month,
      },
      { new: true, runValidators: true }
    );

    if (!updatedSalary) {
      return res.status(404).json({ message: "Salary record not found" });
    }

    res.json({ message: "Salary record updated successfully", salary: updatedSalary });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// DELETE /api/salaries/:id - Delete salary record (DELETE)
router.delete("/:id", isAuthenticated, async (req, res) => {
  try {
    const deletedSalary = await Salary.findByIdAndDelete(req.params.id);

    if (!deletedSalary) {
      return res.status(404).json({ message: "Salary record not found" });
    }

    res.json({ message: "Salary record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
