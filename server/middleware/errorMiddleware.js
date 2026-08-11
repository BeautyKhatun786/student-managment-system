import ApiError from "../utils/ApiError.js";

// 404 handler for unmatched routes
export const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

// Centralized error handler — every thrown error passes through here
// and is normalized into a consistent JSON response.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong";

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // Mongoose invalid ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID.";
  }

  // MongoDB duplicate key error
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0];
    message =
      field === "email"
        ? "A student with this email already exists."
        : `Duplicate value for field: ${field}`;
  }

  if (!(err instanceof ApiError) && process.env.NODE_ENV === "production") {
    // Never leak raw internal error details in production.
    if (statusCode === 500) {
      message = "Something went wrong";
    }
  }

  console.error(err);

  res.status(statusCode).json({
    success: false,
    message,
  });
};
