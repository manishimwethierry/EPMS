const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");
const Department = require("./models/Department");

const seedData = async () => {
  try {
    await connectDB();
    console.log("Seeding database...");

    // Drop existing collections to clean up conflicting casing indexes
    try {
      await mongoose.connection.db.dropCollection("users");
      console.log("Dropped users collection");
    } catch (e) {}
    try {
      await mongoose.connection.db.dropCollection("departments");
      console.log("Dropped departments collection");
    } catch (e) {}
    try {
      await mongoose.connection.db.dropCollection("employees");
      console.log("Dropped employees collection");
    } catch (e) {}
    try {
      await mongoose.connection.db.dropCollection("salaries");
      console.log("Dropped salaries collection");
    } catch (e) {}

    // Seed default admin user
    const adminUser = new User({
      username: "admin",
      password: "admin123",
    });
    await adminUser.save();
    console.log("Admin user created (username: admin, password: admin123)");

    // Seed departments with predefined data
    const departments = [
      {
        DepartmentCode: "CW",
        DepartmentName: "Carwash",
        GrossSalary: 300000,
      },
      {
        DepartmentCode: "ST",
        DepartmentName: "Stock",
        GrossSalary: 200000,
      },
      {
        DepartmentCode: "MC",
        DepartmentName: "Mechanic",
        GrossSalary: 450000,
      },
      {
        DepartmentCode: "ADMS",
        DepartmentName: "Administration Staff",
        GrossSalary: 600000,
      },
    ];

    await Department.insertMany(departments);
    console.log("Departments seeded successfully:");
    departments.forEach((dept) => {
      console.log(
        `  - ${dept.DepartmentCode}: ${dept.DepartmentName} (${dept.GrossSalary.toLocaleString()} RWF)`
      );
    });

    console.log("\nDatabase seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error.message);
    process.exit(1);
  }
};

seedData();
