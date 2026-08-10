"use server";

import prisma from "@/prisma/database";

export type ActsFormsInput = {
  category: "EPA" | "WATER" | "AIR" | "OTHER";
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

export async function getActsFormsForAdminAction(): Promise<
  Array<{
    id: number;
    category: string;
    title: string;
    description: string;
    name: string;
    file: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }>
> {
  try {
    const data = await prisma.acts_forms.findMany({
      orderBy: { createdAt: "desc" },
    });
    return data;
  } catch (error) {
    console.error("Error fetching acts forms:", error);
    return [];
  }
}

export async function getActsFormsByCategoryAction(
  category: "EPA" | "WATER" | "AIR" | "OTHER"
): Promise<
  Array<{
    id: number;
    category: string;
    title: string;
    description: string;
    name: string;
    file: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }>
> {
  try {
    const data = await prisma.acts_forms.findMany({
      where: {
        category: category,
        isActive: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return data;
  } catch (error) {
    console.error("Error fetching acts forms by category:", error);
    return [];
  }
}

export async function createActsFormsAction(
  input: ActsFormsInput
): Promise<ApiResponse> {
  try {
    await prisma.acts_forms.create({
      data: {
        category: input.category,
        title: input.title,
        description: input.description,
        name: input.name,
        file: input.file,
        isActive: true,
      },
    });

    return {
      success: true,
      message: "Acts form created successfully",
    };
  } catch (error) {
    console.error("Error creating acts form:", error);
    return {
      success: false,
      error: "Failed to create acts form",
    };
  }
}

export async function updateActsFormsAction(
  id: number,
  input: Partial<ActsFormsInput>
): Promise<ApiResponse> {
  try {
    await prisma.acts_forms.update({
      where: { id },
      data: {
        ...(input.category && { category: input.category }),
        ...(input.title && { title: input.title }),
        ...(input.description && { description: input.description }),
        ...(input.name && { name: input.name }),
        ...(input.file && { file: input.file }),
      },
    });

    return {
      success: true,
      message: "Acts form updated successfully",
    };
  } catch (error) {
    console.error("Error updating acts form:", error);
    return {
      success: false,
      error: "Failed to update acts form",
    };
  }
}

export async function deleteActsFormsAction(id: number): Promise<ApiResponse> {
  try {
    await prisma.acts_forms.delete({
      where: { id },
    });

    return {
      success: true,
      message: "Acts form deleted successfully",
    };
  } catch (error) {
    console.error("Error deleting acts form:", error);
    return {
      success: false,
      error: "Failed to delete acts form",
    };
  }
}

export async function toggleActsFormsStatusAction(
  id: number,
  isActive: boolean
): Promise<ApiResponse> {
  try {
    await prisma.acts_forms.update({
      where: { id },
      data: { isActive },
    });

    return {
      success: true,
      message: `Acts form ${isActive ? "activated" : "deactivated"} successfully`,
    };
  } catch (error) {
    console.error("Error toggling acts form status:", error);
    return {
      success: false,
      error: "Failed to toggle acts form status",
    };
  }
}
