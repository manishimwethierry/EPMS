const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    employeeNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    FirstName: {
      type: String,
      required: true,
      trim: true,
    },
    LastName: {
      type: String,
      required: true,
      trim: true,
    },
    Position: {
      type: String,
      required: true,
      trim: true,
    },
    Address: {
      type: String,
      required: true,
      trim: true,
    },
    Telephone: {
      type: String,
      required: true,
      trim: true,
    },
    Gender: {
      type: String,
      required: true,
      enum: ["Male", "Female"],
    },
    hiredDate: {
      type: Date,
      required: true,
    },
    DepartmentCode: {
      type: String,
      required: true,
      ref: "Department",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
