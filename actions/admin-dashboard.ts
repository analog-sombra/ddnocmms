"use server";

import prisma from "@/prisma/database";
import { clearAdminSession, getAdminSession } from "@/utils/admin-session";

type DashboardSummary = {
  totalUsers: number;
  totalAdmins: number;
  recentUsers: Array<{
    id: number;
    name: string;
    mobile: string;
    role: "SYSTEM" | "ADMIN" | "USER";
    createdAt: Date;
  }>;
};

export async function getAdminDashboardSummary(): Promise<DashboardSummary> {
  const [totalUsers, totalAdmins, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({
      where: {
        role: {
          in: ["ADMIN", "SYSTEM"],
        },
      },
    }),
    prisma.user.findMany({
      take: 6,
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        mobile: true,
        role: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    totalUsers,
    totalAdmins,
    recentUsers: recentUsers.map((user) => ({
      id: user.id,
      name: user.name ?? "User",
      mobile: user.mobile,
      role: user.role,
      createdAt: user.createdAt,
    })),
  };
}

export async function adminLogoutAction(): Promise<void> {
  await clearAdminSession();
}

export async function requireAdminSession() {
  const session = await getAdminSession();

  if (!session || (session.role !== "ADMIN" && session.role !== "SYSTEM")) {
    return null;
  }

  return session;
}

export async function getAdminSessionAction() {
  return await getAdminSession();
}
