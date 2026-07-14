import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import { env } from "../config/env.js";
import { adminLoginSchema } from "../validators/schemas.js";
import { ApiError } from "../middleware/errorHandler.js";

export const loginAdmin = async (req, res) => {
  const credentials = adminLoginSchema.parse(req.body);

  const admin = await prisma.admin.findUnique({
    where: { username: credentials.username }
  });

  const isPasswordValid = admin ? await bcrypt.compare(credentials.password, admin.passwordHash) : false;

  if (!admin || !isPasswordValid) {
    throw new ApiError(401, "Invalid admin username or password.", "INVALID_CREDENTIALS");
  }

  await prisma.admin.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() }
  });

  const token = jwt.sign({ sub: admin.id, username: admin.username }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
  });

  res.json({
    token,
    admin: {
      id: admin.id,
      username: admin.username
    }
  });
};

export const getCurrentAdmin = (req, res) => {
  res.json({ admin: req.admin });
};
