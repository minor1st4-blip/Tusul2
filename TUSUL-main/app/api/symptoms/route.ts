import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const symptomSchema = z.object({
  description: z.string().min(1),
  symptoms: z.array(z.string()),
  bodyZone: z.string().optional(),
  severity: z.number().min(1).max(10),
  duration: z.string().optional(),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Нэвтрээгүй байна" }, { status: 401 });
  }

  const checks = await prisma.symptomCheck.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return NextResponse.json({ checks });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Нэвтрээгүй байна" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = symptomSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
  }

  // Risk level calculation based on severity
  const riskLevel =
    parsed.data.severity >= 8
      ? "HIGH"
      : parsed.data.severity >= 5
        ? "MEDIUM"
        : "LOW";

  const check = await prisma.symptomCheck.create({
    data: {
      userId: session.user.id,
      ...parsed.data,
      riskLevel,
    },
  });

  return NextResponse.json({ check }, { status: 201 });
}
