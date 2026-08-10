"use server";

import { EGovernanceCategory } from "@/app/generated/prisma/enums";
import prisma from "@/prisma/database";

export type EGovernanceInput = {
  category: EGovernanceCategory;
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

export async function createEGovernanceAction(
  data: EGovernanceInput,
): Promise<ApiResponse> {
  try {
    await prisma.e_governance.create({
      data: {
        category: data.category,
        title: data.title,
        description: data.description,
        name: data.name,
        file: data.file,
        isActive: true,
      },
    });
    return {
      success: true,
      message: "E-Governance item created successfully.",
    };
  } catch (error) {
    console.error("Error creating e-governance item:", error);
    return {
      success: false,
      error: "Failed to create e-governance item.",
    };
  }
}

export async function getEGovernanceByCategoryAction(
  category: EGovernanceCategory,
) {
  try {
    const items = await prisma.e_governance.findMany({
      where: {
        category: category,
        isActive: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return items;
  } catch (error) {
    console.error("Error fetching e-governance items:", error);
    throw error;
  }
}

export async function getEGovernanceForAdminAction() {
  try {
    const items = await prisma.e_governance.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    return items;
  } catch (error) {
    console.error("Error fetching e-governance items for admin:", error);
    throw error;
  }
}

export async function updateEGovernanceAction(
  id: number,
  data: Partial<EGovernanceInput>,
): Promise<ApiResponse> {
  try {
    await prisma.e_governance.update({
      where: { id },
      data: {
        ...(data.category && { category: data.category }),
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.name && { name: data.name }),
        ...(data.file && { file: data.file }),
      },
    });
    return {
      success: true,
      message: "E-Governance item updated successfully.",
    };
  } catch (error) {
    console.error("Error updating e-governance item:", error);
    return {
      success: false,
      error: "Failed to update e-governance item.",
    };
  }
}

export async function deleteEGovernanceAction(
  id: number,
): Promise<ApiResponse> {
  try {
    await prisma.e_governance.delete({
      where: { id },
    });
    return {
      success: true,
      message: "E-Governance item deleted successfully.",
    };
  } catch (error) {
    console.error("Error deleting e-governance item:", error);
    return {
      success: false,
      error: "Failed to delete e-governance item.",
    };
  }
}

export async function toggleEGovernanceStatusAction(
  id: number,
  isActive: boolean,
): Promise<ApiResponse> {
  try {
    await prisma.e_governance.update({
      where: { id },
      data: { isActive },
    });
    return {
      success: true,
      message: `E-Governance item ${isActive ? "activated" : "deactivated"} successfully.`,
    };
  } catch (error) {
    console.error("Error toggling e-governance item status:", error);
    return {
      success: false,
      error: "Failed to update e-governance item status.",
    };
  }
}
