import { getCurrentUser } from "@/lib/session";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function requireAdmin() {
  const currentUser = await getCurrentUser();
  if (!currentUser)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({
    where: { id: Number(currentUser.id) },
    select: { role: true }
  });
  if (!user || user.role !== "ADMIN")
    return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
  return null;
}