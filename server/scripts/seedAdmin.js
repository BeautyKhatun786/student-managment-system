// Seeds the first Admin account for local development.
// Run with: npm run seed:admin
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";

dotenv.config();

const DEFAULT_ADMIN = {
  name: "Admin",
  email: "admin@example.com",
  password: "Admin@123",
};

const seedAdmin = async () => {
  await connectDB();

  const existing = await Admin.findOne({ email: DEFAULT_ADMIN.email });
  if (existing) {
    console.log("An admin with this email already exists. Skipping seed.");
    await mongoose.connection.close();
    return;
  }

  const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN.password, 10);

  await Admin.create({
    name: DEFAULT_ADMIN.name,
    email: DEFAULT_ADMIN.email,
    password: hashedPassword,
  });

  console.log("Admin account created successfully.");
  console.log(`Email: ${DEFAULT_ADMIN.email}`);
  console.log(`Password: ${DEFAULT_ADMIN.password}`);
  console.log("IMPORTANT: Change this password before deploying to production.");

  await mongoose.connection.close();
};

seedAdmin().catch((err) => {
  console.error("Failed to seed admin:", err);
  process.exit(1);
});
