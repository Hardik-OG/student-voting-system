import { ZodError } from "zod";

export class ApiError extends Error {
  constructor(statusCode, message, code = "API_ERROR", details = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export const notFoundHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`, "ROUTE_NOT_FOUND"));
};

export const errorHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed.",
      code: "VALIDATION_ERROR",
      details: error.flatten()
    });
  }

  if (error?.code === "P2002") {
    return res.status(409).json({
      message: "A record with this unique value already exists.",
      code: "DUPLICATE_RECORD",
      details: error.meta
    });
  }

  if (
    error?.code === "P1001" ||
    error?.errorCode === "P1001" ||
    error?.code === "P2024" ||
    (error?.name === "PrismaClientInitializationError" &&
      (error?.message?.includes("DATABASE_URL") || error?.message?.includes("Can't reach database server")))
  ) {
    return res.status(503).json({
      message: "Database is unavailable. Check DATABASE_URL and PostgreSQL connectivity.",
      code: "DATABASE_UNAVAILABLE"
    });
  }

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      message: error.message,
      code: error.code,
      details: error.details
    });
  }

  console.error(error);

  return res.status(500).json({
    message: "Internal server error.",
    code: "INTERNAL_SERVER_ERROR"
  });
};
