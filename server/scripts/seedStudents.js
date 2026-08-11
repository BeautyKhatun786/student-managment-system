// Seeds a few sample students for local development.
// Run with: npm run seed:students
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Student from "../models/Student.js";

dotenv.config();

const sampleStudents = [
  {
    fullName: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "9876543210",
    gender: "Male",
    dateOfBirth: "2001-05-14",
    course: "MCA",
    address: "Kolkata, West Bengal",
    status: "Active",
  },
  {
    fullName: "Priya Das",
    email: "priya@example.com",
    phone: "9876501234",
    gender: "Female",
    dateOfBirth: "2002-08-21",
    course: "BCA",
    address: "Howrah, West Bengal",
    status: "Active",
  },
  {
    fullName: "Amit Roy",
    email: "amit@example.com",
    phone: "9876512345",
    gender: "Male",
    dateOfBirth: "2000-01-30",
    course: "B.Tech",
    address: "Durgapur, West Bengal",
    status: "Inactive",
  },
];

const seedStudents = async () => {
  await connectDB();

  for (const data of sampleStudents) {
    const exists = await Student.findOne({ email: data.email });
    if (!exists) {
      await Student.create(data);
      console.log(`Created: ${data.fullName}`);
    } else {
      console.log(`Skipped (already exists): ${data.fullName}`);
    }
  }

  console.log("Student seeding complete.");
  await mongoose.connection.close();
};

seedStudents().catch((err) => {
  console.error("Failed to seed students:", err);
  process.exit(1);
});
