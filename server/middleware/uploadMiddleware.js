import multer from "multer";
import path from "path";
import crypto from "crypto";
import ApiError from "../utils/ApiError.js";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png"];
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve("uploads/students"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `student-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  const validExt = ALLOWED_EXTENSIONS.includes(ext);
  const validMime = ALLOWED_MIME_TYPES.includes(file.mimetype);

  if (!validExt || !validMime) {
    return cb(new ApiError(400, "Only JPG, JPEG and PNG images are allowed."));
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
});

// Wrap multer's single-file middleware so file-size / file-type errors
// are converted into the app's consistent JSON error format.
export const uploadProfileImage = (req, res, next) => {
  const singleUpload = upload.single("profileImage");

  singleUpload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return next(new ApiError(400, "Image size must be less than 2 MB."));
      }
      return next(new ApiError(400, err.message));
    } else if (err) {
      return next(err);
    }
    next();
  });
};

export default upload;
