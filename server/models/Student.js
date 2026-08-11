import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    profileImage: {
      type: String,
      default: "",
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [3, "Full name must be at least 3 characters"],
      maxlength: [100, "Full name must be at most 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: [true, "Gender is required"],
    },
    dateOfBirth: {
      type: Date,
      required: [true, "Date of birth is required"],
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Indexes for frequently searched / filtered fields
studentSchema.index({ fullName: "text", email: "text" });
studentSchema.index({ course: 1 });
studentSchema.index({ status: 1 });
studentSchema.index({ createdAt: -1 });

const Student = mongoose.model("Student", studentSchema);

export default Student;
