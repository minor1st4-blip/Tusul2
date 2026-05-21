import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function requireAdmin(role: string | undefined) {
  return role === "ADMIN";
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || !requireAdmin(session.user.role)) {
    return NextResponse.json({ error: "Хандах эрх байхгүй" }, { status: 403 });
  }

  const [totalUsers, activeToday, auditLogs, symptomChecks] = await Promise.all([
    prisma.user.count(),
    prisma.session.count({
      where: {
        expires: { gt: new Date() },
      },
    }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 30,
      include: {
        user: { select: { name: true, email: true } },
      },
    }),
    prisma.symptomCheck.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      },
    }),
  ]);

  return NextResponse.json({
    stats: {
      totalUsers,
      activeToday,
      symptomChecksToday: symptomChecks,
    },
    auditLogs,
  });
}
