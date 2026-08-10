"use server";

import prisma from "@/prisma/database";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export type FormsNotificationInput = {
  category: "NEWGUIDELINE" | "NOTIFICATIONS" | "CHECKLIST" | "FORMS";
  title: string;
  description: string;
  name: string;
  file: string;
};

export type ApiResponse<T = unknown> = {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
};

export async function uploadFileAction(file: File): Promise<ApiResponse<{ filepath: string }>> {
  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create upload directory if it doesn't exist
    const uploadDir = join(process.cwd(), "upload");
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const filename = `${timestamp}-${file.name}`;
    const filepath = join(uploadDir, filename);

    // Write file to disk
    await writeFile(filepath, buffer);

    // Return the file path relative to the upload folder
    return {
      success: true,
      data: { filepath: `/upload/${filename}` },
      message: "File uploaded successfully",
    };
  } catch (error) {
    console.error("Upload error:", error);
    return {
      success: false,
      error: "File upload failed",
    };
  }
}

export async function getFormsNotificationsForAdminAction() {
  try {
    const notifications = await prisma.forms_notification.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return notifications;
  } catch (error) {
    console.error("Error fetching forms notifications:", error);
    throw error;
  }
}

export async function createFormsNotificationAction(
  input: FormsNotificationInput,
): Promise<ApiResponse> {
  try {
    await prisma.forms_notification.create({
      data: {
        category: input.category,
        title: input.title,
        description: input.description,
        name: input.name,
        file: input.file,
      },
    });

    return {
      success: true,
      message: "Forms notification created successfully.",
    };
  } catch (error) {
    console.error("Error creating forms notification:", error);
    return {
      success: false,
      error: "Failed to create forms notification.",
    };
  }
}

export async function updateFormsNotificationAction(
  id: number,
  input: FormsNotificationInput,
): Promise<ApiResponse> {
  try {
    await prisma.forms_notification.update({
      where: { id },
      data: {
        category: input.category,
        title: input.title,
        description: input.description,
        name: input.name,
        file: input.file,
      },
    });

    return {
      success: true,
      message: "Forms notification updated successfully.",
    };
  } catch (error) {
    console.error("Error updating forms notification:", error);
    return {
      success: false,
      error: "Failed to update forms notification.",
    };
  }
}

export async function deleteFormsNotificationAction(
  id: number,
): Promise<ApiResponse> {
  try {
    await prisma.forms_notification.delete({
      where: { id },
    });

    return {
      success: true,
      message: "Forms notification deleted successfully.",
    };
  } catch (error) {
    console.error("Error deleting forms notification:", error);
    return {
      success: false,
      error: "Failed to delete forms notification.",
    };
  }
}

export async function toggleFormsNotificationStatusAction(
  id: number,
  isActive: boolean,
): Promise<ApiResponse> {
  try {
    await prisma.forms_notification.update({
      where: { id },
      data: { isActive },
    });

    return {
      success: true,
      message: "Status updated successfully.",
    };
  } catch (error) {
    console.error("Error updating forms notification status:", error);
    return {
      success: false,
      error: "Failed to update status.",
    };
  }
}

export async function getFormsNotificationsByCategoryAction(
  category: "NEWGUIDELINE" | "NOTIFICATIONS" | "CHECKLIST" | "FORMS",
) {
  try {
    const notifications = await prisma.forms_notification.findMany({
      where: {
        category,
        isActive: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return notifications;
  } catch (error) {
    console.error("Error fetching forms notifications by category:", error);
    throw error;
  }
}
