import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const appointmentSchema = z.object({
  doctorName: z.string().min(1),
  specialty: z.string().min(1),
  scheduledAt: z.string().datetime(),
  type: z.enum(["video", "chat", "in-person"]).default("video"),
  notes: z.string().optional(),
});

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Нэвтрээгүй байна" }, { status: 401 });
  }

  const appointments = await prisma.appointment.findMany({
    where: { userId: session.user.id },
    orderBy: { scheduledAt: "asc" },
  });

  return NextResponse.json({ appointments });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Нэвтрээгүй байна" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
  }

  const appointment = await prisma.appointment.create({
    data: {
      userId: session.user.id,
      ...parsed.data,
      scheduledAt: new Date(parsed.data.scheduledAt),
    },
  });

  // Create notification
  await prisma.notification.create({
    data: {
      userId: session.user.id,
      titleMn: "Цаг товлолт баталгаажлаа",
      titleEn: "Appointment confirmed",
      bodyMn: `${parsed.data.doctorName}-тай цаг товлогдлоо`,
      bodyEn: `Appointment with ${parsed.data.doctorName} is confirmed`,
      category: "appointment",
    },
  });

  return NextResponse.json({ appointment }, { status: 201 });
}
