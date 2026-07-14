import prisma from "../config/prisma.js";
import { parseStudentsCsv } from "../utils/csv.js";
import { paramsStudentIdSchema, studentCreateSchema } from "../validators/schemas.js";
import { ApiError } from "../middleware/errorHandler.js";

const parseBoolean = (value) => {
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
};

export const listStudents = async (req, res) => {
  const hasVoted = parseBoolean(req.query.hasVoted);
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";

  const students = await prisma.student.findMany({
    where: {
      ...(hasVoted === undefined ? {} : { hasVoted }),
      ...(search
        ? {
            OR: [
              { studentId: { contains: search, mode: "insensitive" } },
              { name: { contains: search, mode: "insensitive" } },
              { department: { contains: search, mode: "insensitive" } }
            ]
          }
        : {})
    },
    orderBy: [{ department: "asc" }, { year: "asc" }, { name: "asc" }],
    select: {
      id: true,
      studentId: true,
      name: true,
      department: true,
      year: true,
      hasVoted: true,
      updatedAt: true
    }
  });

  res.json({ students });
};

export const addStudent = async (req, res) => {
  const data = studentCreateSchema.parse(req.body);

  const student = await prisma.student.create({ data }).catch((error) => {
    if (error.code === "P2002") {
      throw new ApiError(409, "This Student ID already exists.", "STUDENT_DUPLICATE");
    }
    throw error;
  });

  res.status(201).json({
    message: "Student ID added successfully.",
    student
  });
};

export const deleteStudent = async (req, res) => {
  const { studentId } = paramsStudentIdSchema.parse(req.params);

  await prisma.student
    .delete({
      where: { studentId }
    })
    .catch((error) => {
      if (error.code === "P2025") {
        throw new ApiError(404, "Student ID not found.", "STUDENT_NOT_FOUND");
      }
      if (error.code === "P2003") {
        throw new ApiError(
          409,
          "This student has a recorded vote and cannot be deleted until voting is reset.",
          "STUDENT_HAS_VOTE"
        );
      }
      throw error;
    });

  res.json({ message: "Student ID deleted successfully." });
};

export const importStudents = async (req, res) => {
  const csvText = req.file?.buffer?.toString("utf8") || req.body?.csv;

  if (!csvText) {
    throw new ApiError(400, "Upload a CSV file or provide a CSV string.", "CSV_REQUIRED");
  }

  const students = parseStudentsCsv(csvText);
  const existingStudents = await prisma.student.findMany({
    where: {
      studentId: {
        in: students.map((student) => student.studentId)
      }
    },
    select: { studentId: true }
  });
  const existingIds = new Set(existingStudents.map((student) => student.studentId));

  for (const student of students) {
    await prisma.student.upsert({
      where: { studentId: student.studentId },
      update: {
        name: student.name,
        department: student.department,
        year: student.year
      },
      create: student
    });
  }

  res.json({
    message: "Student IDs imported successfully.",
    summary: {
      totalRows: students.length,
      created: students.filter((student) => !existingIds.has(student.studentId)).length,
      updated: students.filter((student) => existingIds.has(student.studentId)).length
    }
  });
};
