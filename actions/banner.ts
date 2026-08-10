"use server";

import db from "@/prisma/database";

export async function getBannersAction() {
  try {
    const now = new Date();
    const banners = await db.banner.findMany({
      where: {
        isActive: true,
        OR: [
          { final_date: null },
          { final_date: { gt: now } }
        ]
      },
      orderBy: { order: "asc" },
    });
    return banners;
  } catch (error) {
    console.error("Error fetching banners:", error);
    return [];
  }
}

export async function getAllBannersAction() {
  try {
    const banners = await db.banner.findMany({
      orderBy: { order: "asc" },
    });
    return banners;
  } catch (error) {
    console.error("Error fetching all banners:", error);
    return [];
  }
}

export async function createBannerAction(data: {
  imageUrl: string;
  title: string;
  final_date?: Date;
  order: number;
}) {
  try {
    const result = await db.banner.create({
      data: {
        imageUrl: data.imageUrl,
        title: data.title,
        final_date: data.final_date,
        order: data.order,
        isActive: true,
      },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating banner:", error);
    return { success: false, error: "Failed to create banner" };
  }
}

export async function updateBannerAction(
  id: number,
  data: {
    imageUrl?: string;
    title?: string;
    final_date?: Date;
    order?: number;
    isActive?: boolean;
  }
) {
  try {
    const result = await db.banner.update({
      where: { id },
      data,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating banner:", error);
    return { success: false, error: "Failed to update banner" };
  }
}

export async function deleteBannerAction(id: number) {
  try {
    await db.banner.update({
      where: { id },
      data: { isActive: false },
    });
    return { success: true };
  } catch (error) {
    console.error("Error deleting banner:", error);
    return { success: false, error: "Failed to delete banner" };
  }
}
