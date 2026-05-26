const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema(
  {
    DepartmentCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    DepartmentName: {
      type: String,
      required: true,
      trim: true,
    },
    GrossSalary: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Department", departmentSchema);
