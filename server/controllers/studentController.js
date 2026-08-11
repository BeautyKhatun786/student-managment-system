import fs from "fs";
import path from "path";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import Student from "../models/Student.js";
import { validateStudentPayload } from "../utils/validators.js";

const UPLOADS_DIR = path.resolve("uploads/students");

const deleteImageFile = (filename) => {
  if (!filename) return;
  const filePath = path.join(UPLOADS_DIR, filename);
  fs.unlink(filePath, (err) => {
    // Ignore "file doesn't exist" errors — nothing to clean up.
    if (err && err.code !== "ENOENT") {
      console.error(`Failed to delete image ${filename}:`, err.message);
    }
  });
};

const toPublicStudent = (student) => student; // reserved for future shaping

// @desc    Create a student
// @route   POST /api/students
// @access  Private
export const createStudent = asyncHandler(async (req, res) => {
  const errors = validateStudentPayload(req.body);
  if (errors.length) {
    // Clean up an uploaded file if validation fails after upload.
    if (req.file) deleteImageFile(req.file.filename);
    throw new ApiError(400, errors[0]);
  }

  const existing = await Student.findOne({ email: req.body.email.toLowerCase().trim() });
  if (existing) {
    if (req.file) deleteImageFile(req.file.filename);
    throw new ApiError(409, "A student with this email already exists.");
  }

  const student = await Student.create({
    fullName: req.body.fullName.trim(),
    email: req.body.email.toLowerCase().trim(),
    phone: req.body.phone.trim(),
    gender: req.body.gender,
    dateOfBirth: req.body.dateOfBirth,
    course: req.body.course.trim(),
    address: req.body.address.trim(),
    status: req.body.status || "Active",
    profileImage: req.file ? `/uploads/students/${req.file.filename}` : "",
  });

  res.status(201).json({
    success: true,
    message: "Student added successfully.",
    data: toPublicStudent(student),
  });
});

// @desc    Get students with search, filter, pagination
// @route   GET /api/students
// @access  Private
export const getStudents = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.max(parseInt(req.query.limit, 10) || 10, 1);
  const { search, course, status } = req.query;

  const query = {};

  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), "i");
    query.$or = [{ fullName: regex }, { email: regex }];
  }

  if (course && course.trim() && course !== "All Courses") {
    query.course = course.trim();
  }

  if (status && status.trim() && status !== "All Status") {
    query.status = status.trim();
  }

  const totalStudents = await Student.countDocuments(query);
  const totalPages = Math.max(Math.ceil(totalStudents / limit), 1);

  const students = await Student.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.status(200).json({
    success: true,
    students,
    pagination: {
      currentPage: page,
      totalPages,
      totalStudents,
      limit,
    },
  });
});

// @desc    Get a single student
// @route   GET /api/students/:id
// @access  Private
export const getStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    throw new ApiError(404, "Student not found.");
  }
  res.status(200).json({ success: true, data: student });
});

// @desc    Update a student
// @route   PUT /api/students/:id
// @access  Private
export const updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    if (req.file) deleteImageFile(req.file.filename);
    throw new ApiError(404, "Student not found.");
  }

  const errors = validateStudentPayload(req.body, { partial: true });
  if (errors.length) {
    if (req.file) deleteImageFile(req.file.filename);
    throw new ApiError(400, errors[0]);
  }

  if (req.body.email && req.body.email.toLowerCase().trim() !== student.email) {
    const existing = await Student.findOne({ email: req.body.email.toLowerCase().trim() });
    if (existing) {
      if (req.file) deleteImageFile(req.file.filename);
      throw new ApiError(409, "A student with this email already exists.");
    }
  }

  const fields = ["fullName", "email", "phone", "gender", "dateOfBirth", "course", "address", "status"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined && req.body[field] !== "") {
      student[field] = field === "email" ? req.body[field].toLowerCase().trim() : req.body[field];
    }
  });

  // Replace image only if a new one was uploaded; otherwise keep existing.
  if (req.file) {
    const oldImage = student.profileImage;
    student.profileImage = `/uploads/students/${req.file.filename}`;
    if (oldImage) {
      const oldFilename = path.basename(oldImage);
      deleteImageFile(oldFilename);
    }
  }

  await student.save();

  res.status(200).json({
    success: true,
    message: "Student updated successfully.",
    data: student,
  });
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Private
export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    throw new ApiError(404, "Student not found.");
  }

  if (student.profileImage) {
    deleteImageFile(path.basename(student.profileImage));
  }

  await student.deleteOne();

  res.status(200).json({
    success: true,
    message: "Student deleted successfully.",
  });
});
