"use server";

import { OfficeType } from "@/app/generated/prisma/enums";
import db from "@/prisma/database";

export async function getOfficeContactsAction() {
  try {
    const contacts = await db.office_contact.findMany({
      orderBy: { createdAt: "desc" },
    });
    return { success: true, data: contacts };
  } catch (error) {
    console.error("Error fetching office contacts:", error);
    return { success: false, error: "Failed to fetch contacts" };
  }
}

export async function getOfficeContactAction(id: number) {
  try {
    const contact = await db.office_contact.findUnique({
      where: { id },
    });
    return { success: true, data: contact };
  } catch (error) {
    console.error("Error fetching office contact:", error);
    return { success: false, error: "Failed to fetch contact" };
  }
}

export async function createOfficeContactAction(data: {
  type: OfficeType;
  address: string;
  phone: string;
  fax: string;
  chairmanEmail: string;
  memberEmail: string;
}) {
  try {
    const result = await db.office_contact.create({
      data: {
        type: data.type,
        address: data.address,
        phone: data.phone,
        fax: data.fax,
        chairmanEmail: data.chairmanEmail,
        memberEmail: data.memberEmail,
        isActive: true,
      },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating office contact:", error);
    return { success: false, error: "Failed to create contact" };
  }
}

export async function updateOfficeContactAction(
  id: number,
  data: {
    type?: OfficeType;
    address?: string;
    phone?: string;
    fax?: string;
    chairmanEmail?: string;
    memberEmail?: string;
    isActive?: boolean;
  }
) {
  try {
    const result = await db.office_contact.update({
      where: { id },
      data: {
        ...(data.type && { type: data.type }),
        ...(data.address && { address: data.address }),
        ...(data.phone && { phone: data.phone }),
        ...(data.fax && { fax: data.fax }),
        ...(data.chairmanEmail && { chairmanEmail: data.chairmanEmail }),
        ...(data.memberEmail && { memberEmail: data.memberEmail }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating office contact:", error);
    return { success: false, error: "Failed to update contact" };
  }
}

export async function deleteOfficeContactAction(id: number) {
  try {
    await db.office_contact.delete({
      where: { id },
    });
    return { success: true };
  } catch (error) {
    console.error("Error deleting office contact:", error);
    return { success: false, error: "Failed to delete contact" };
  }
}

export async function toggleOfficeContactStatusAction(id: number) {
  try {
    const contact = await db.office_contact.findUnique({
      where: { id },
      select: { isActive: true },
    });

    if (!contact) {
      return { success: false, error: "Contact not found" };
    }

    const result = await db.office_contact.update({
      where: { id },
      data: { isActive: !contact.isActive },
    });

    return { success: true, data: result };
  } catch (error) {
    console.error("Error toggling contact status:", error);
    return { success: false, error: "Failed to toggle status" };
  }
}
