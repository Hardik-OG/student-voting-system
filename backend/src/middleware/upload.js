import multer from "multer";
import { ApiError } from "./errorHandler.js";

export const uploadCsv = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024
  },
  fileFilter: (_req, file, callback) => {
    const isCsv =
      file.mimetype === "text/csv" ||
      file.mimetype === "application/vnd.ms-excel" ||
      file.originalname.toLowerCase().endsWith(".csv");

    if (!isCsv) {
      callback(new ApiError(400, "Only CSV files are allowed.", "INVALID_FILE_TYPE"));
      return;
    }

    callback(null, true);
  }
});
