import dotenv from "dotenv";

dotenv.config();

const frontendUrls = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

const jwtSecret = process.env.JWT_SECRET || "development-only-secret-change-before-deploy";

if (process.env.NODE_ENV === "production" && jwtSecret.includes("development-only")) {
  throw new Error("JWT_SECRET must be set to a strong value in production.");
}

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "8h",
  frontendUrls
};
