const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    employeeNumber: {
      type: String,
      required: true,
      ref: "Employee",
    },
    GrossSalary: {
      type: Number,
      required: true,
    },
    TotalDeduction: {
      type: Number,
      required: true,
    },
    NetSalary: {
      type: Number,
      required: true,
    },
    month: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Auto-calculate NetSalary before saving
salarySchema.pre("save", function (next) {
  this.NetSalary = this.GrossSalary - this.TotalDeduction;
  next();
});

// Auto-calculate NetSalary before updating
salarySchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate();
  if (update.GrossSalary !== undefined && update.TotalDeduction !== undefined) {
    update.NetSalary = update.GrossSalary - update.TotalDeduction;
  }
  next();
});

module.exports = mongoose.model("Salary", salarySchema);
