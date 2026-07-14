import prisma from "../config/prisma.js";

export const ensureElectionSetting = async () =>
  prisma.electionSetting.upsert({
    where: { id: "global" },
    update: {},
    create: { id: "global", title: "Student Council Election", isOpen: false }
  });

export const getElectionStatus = async (_req, res) => {
  const [setting, totalVotes, candidateCount] = await prisma.$transaction([
    prisma.electionSetting.upsert({
      where: { id: "global" },
      update: {},
      create: { id: "global", title: "Student Council Election", isOpen: false }
    }),
    prisma.vote.count(),
    prisma.candidate.count()
  ]);

  res.json({
    title: setting.title,
    isOpen: setting.isOpen,
    totalVotes,
    candidateCount,
    updatedAt: setting.updatedAt
  });
};

export const openVoting = async (_req, res) => {
  const setting = await prisma.electionSetting.upsert({
    where: { id: "global" },
    update: { isOpen: true },
    create: { id: "global", title: "Student Council Election", isOpen: true }
  });

  res.json({ message: "Voting is now open.", election: setting });
};

export const closeVoting = async (_req, res) => {
  const setting = await prisma.electionSetting.upsert({
    where: { id: "global" },
    update: { isOpen: false },
    create: { id: "global", title: "Student Council Election", isOpen: false }
  });

  res.json({ message: "Voting is now closed.", election: setting });
};

export const resetVoting = async (_req, res) => {
  await prisma.$transaction([
    prisma.vote.deleteMany(),
    prisma.student.updateMany({ data: { hasVoted: false } }),
    prisma.electionSetting.upsert({
      where: { id: "global" },
      update: { isOpen: false },
      create: { id: "global", title: "Student Council Election", isOpen: false }
    })
  ]);

  res.json({ message: "Voting has been reset and closed." });
};
