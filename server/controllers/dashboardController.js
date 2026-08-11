import asyncHandler from "../utils/asyncHandler.js";
import Student from "../models/Student.js";

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
export const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalStudents, activeStudents, inactiveStudents, recentStudents] =
    await Promise.all([
      Student.countDocuments({}),
      Student.countDocuments({ status: "Active" }),
      Student.countDocuments({ status: "Inactive" }),
      Student.find({}).sort({ createdAt: -1 }).limit(5),
    ]);

  res.status(200).json({
    success: true,
    data: {
      totalStudents,
      activeStudents,
      inactiveStudents,
      recentStudents,
    },
  });
});
