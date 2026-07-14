import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import { env } from "../config/env.js";
import { ApiError } from "./errorHandler.js";

export const authenticateAdmin = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      throw new ApiError(401, "Admin authentication is required.", "AUTH_REQUIRED");
    }

    const payload = jwt.verify(token, env.jwtSecret);
    const admin = await prisma.admin.findUnique({
      where: { id: payload.sub },
      select: { id: true, username: true }
    });

    if (!admin) {
      throw new ApiError(401, "Admin account no longer exists.", "AUTH_INVALID");
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }

    next(new ApiError(401, "Invalid or expired admin session.", "AUTH_INVALID"));
  }
};
