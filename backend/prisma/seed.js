import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

const sampleStudents = [
  { studentId: "STU-1001", name: "Aarav Mehta", department: "Computer Science", year: 2 },
  { studentId: "STU-1002", name: "Maya Rao", department: "Electronics", year: 3 },
  { studentId: "STU-1003", name: "Kabir Shah", department: "Mechanical", year: 1 }
];

const sampleCandidates = [
  {
    name: "Nisha Kapoor",
    position: "President",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    shortDescription: "Focused on transparent student governance and inclusive events."
  },
  {
    name: "Rohan Iyer",
    position: "President",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    shortDescription: "Committed to academic support, clubs, and campus infrastructure."
  }
];

async function main() {
  const username = process.env.ADMIN_USERNAME || "admin";
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.admin.upsert({
    where: { username },
    update: { passwordHash },
    create: { username, passwordHash }
  });

  await prisma.electionSetting.upsert({
    where: { id: "global" },
    update: {},
    create: { id: "global", title: "Student Council Election", isOpen: false }
  });

  if (process.env.SEED_SAMPLE_DATA === "true") {
    for (const student of sampleStudents) {
      await prisma.student.upsert({
        where: { studentId: student.studentId },
        update: student,
        create: student
      });
    }

    const existingCandidateCount = await prisma.candidate.count();
    if (existingCandidateCount === 0) {
      await prisma.candidate.createMany({ data: sampleCandidates });
    }
  }

  console.log(`Seed complete. Admin username: ${username}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
