import { z } from "zod";

const id = z.string().trim().min(1).max(128);

export const adminLoginSchema = z.object({
  username: z.string().trim().min(3).max(80),
  password: z.string().min(8).max(200)
});

export const studentIdSchema = z.object({
  studentId: z.string().trim().min(2).max(80)
});

export const castVoteSchema = studentIdSchema.extend({
  candidateId: id
});

export const candidateCreateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  photoUrl: z.string().trim().url().max(600),
  position: z.string().trim().min(2).max(120),
  shortDescription: z.string().trim().min(2).max(500)
});

export const candidateUpdateSchema = candidateCreateSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  "At least one candidate field is required."
);

export const studentCreateSchema = z.object({
  studentId: z.string().trim().min(2).max(80),
  name: z.string().trim().min(2).max(120),
  department: z.string().trim().min(2).max(120),
  year: z.coerce.number().int().min(1).max(10)
});

export const paramsIdSchema = z.object({
  id
});

export const paramsStudentIdSchema = z.object({
  studentId: z.string().trim().min(2).max(80)
});
