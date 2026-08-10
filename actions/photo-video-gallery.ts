"use server";

import db from "@/prisma/database";

interface PhotoVideoGalleryData {
  title: string;
  description: string;
  type: "PHOTO" | "VIDEO";
  url: string;
}

export async function uploadPhotoVideoAction(
  data: PhotoVideoGalleryData
) {
  try {
    const result = await db.photo_video_gallery.create({
      data: {
        title: data.title,
        description: data.description,
        type: data.type,
        url: data.url,
        isActive: true,
      },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error uploading photo/video:", error);
    return { success: false, error: "Failed to upload" };
  }
}

export async function getPhotoVideoGalleryAction() {
  try {
    const items = await db.photo_video_gallery.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });
    return items;
  } catch (error) {
    console.error("Error fetching gallery:", error);
    return [];
  }
}

export async function deletePhotoVideoAction(id: number) {
  try {
    await db.photo_video_gallery.update({
      where: { id },
      data: { isActive: false },
    });
    return { success: true };
  } catch (error) {
    console.error("Error deleting photo/video:", error);
    return { success: false, error: "Failed to delete" };
  }
}

export async function updatePhotoVideoAction(
  id: number,
  data: Partial<PhotoVideoGalleryData>
) {
  try {
    const result = await db.photo_video_gallery.update({
      where: { id },
      data,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating photo/video:", error);
    return { success: false, error: "Failed to update" };
  }
}
