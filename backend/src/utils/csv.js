import { parse } from "csv-parse/sync";
import { ApiError } from "../middleware/errorHandler.js";

const normalizeKey = (key) => key.toLowerCase().replace(/[\s_-]/g, "");

const pick = (row, keys) => {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== null && String(row[key]).trim() !== "") {
      return String(row[key]).trim();
    }
  }
  return "";
};

export const parseStudentsCsv = (csvText) => {
  let records;

  try {
    records = parse(csvText, {
      columns: (headers) => headers.map(normalizeKey),
      skip_empty_lines: true,
      trim: true,
      bom: true
    });
  } catch {
    throw new ApiError(400, "Could not parse CSV file.", "CSV_PARSE_ERROR");
  }

  const students = [];
  const seen = new Set();

  records.forEach((row, index) => {
    const studentId = pick(row, ["studentid", "id", "rollnumber", "registrationnumber"]);
    const name = pick(row, ["name", "studentname", "fullname"]);
    const department = pick(row, ["department", "dept", "program"]);
    const yearRaw = pick(row, ["year", "classyear", "studyear"]);
    const year = Number(yearRaw);

    if (!studentId || !name || !department || !Number.isInteger(year)) {
      throw new ApiError(400, `CSV row ${index + 2} is missing required student data.`, "CSV_VALIDATION_ERROR");
    }

    if (!seen.has(studentId)) {
      seen.add(studentId);
      students.push({ studentId, name, department, year });
    }
  });

  if (students.length === 0) {
    throw new ApiError(400, "CSV file does not contain any student rows.", "CSV_EMPTY");
  }

  return students;
};

const escapeCell = (value) => {
  const text = String(value ?? "");
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
};

export const toCsv = (headers, rows) => {
  const lines = [headers.map(escapeCell).join(",")];
  rows.forEach((row) => {
    lines.push(headers.map((header) => escapeCell(row[header])).join(","));
  });
  return `${lines.join("\n")}\n`;
};
