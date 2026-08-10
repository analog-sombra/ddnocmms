"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/prisma/database";
import { getAdminSession } from "@/utils/admin-session";

type OfficialUpdateCategory =
  | "WHATS_NEW"
  | "CIRCULAR"
  | "PUBLIC_NOTICE"
  | "TENDER";

type OfficialUpdateStatus =
  | "ACTIVE"
  | "PUBLISHED"
  | "OPEN"
  | "CLOSING_SOON";

type OfficialUpdateRecord = {
  id: number;
  category: OfficialUpdateCategory;
  title: string;
  description: string;
  status: OfficialUpdateStatus | null;
  linkUrl: string | null;
  eventDate: string;
  deadline: string | null;
  isActive: boolean;
  createdAt: string;
};

type OfficialUpdatesByTab = {
  whatsNew: OfficialUpdateRecord[];
  news: OfficialUpdateRecord[];
  notices: OfficialUpdateRecord[];
  tenders: OfficialUpdateRecord[];
};

type CreateOfficialUpdatePayload = {
  category: OfficialUpdateCategory;
  title: string;
  description: string;
  eventDate: string;
  deadline?: string;
  status?: OfficialUpdateStatus;
  linkUrl?: string;
  isActive?: boolean;
};

type ActionResult = {
  success: boolean;
  message?: string;
  error?: string;
};

type ParsedOfficialUpdateData = {
  category: OfficialUpdateCategory;
  title: string;
  description: string;
  eventDate: Date;
  deadline: Date | null;
  status: OfficialUpdateStatus | null;
  linkUrl: string | null;
  isActive: boolean;
};

const normalizeRecord = (row: {
  id: number;
  category: OfficialUpdateCategory;
  title: string;
  description: string;
  status: string | null;
  linkUrl: string | null;
  eventDate: Date;
  deadline: Date | null;
  isActive: boolean;
  createdAt: Date;
}): OfficialUpdateRecord => ({
  id: row.id,
  category: row.category,
  title: row.title,
  description: row.description,
  status: row.status as OfficialUpdateStatus | null,
  linkUrl: row.linkUrl,
  eventDate: row.eventDate.toISOString(),
  deadline: row.deadline ? row.deadline.toISOString() : null,
  isActive: row.isActive,
  createdAt: row.createdAt.toISOString(),
});

const mapCategoryToTab = (category: OfficialUpdateCategory): keyof OfficialUpdatesByTab => {
  if (category === "WHATS_NEW") {
    return "whatsNew";
  }

  if (category === "CIRCULAR") {
    return "news";
  }

  if (category === "PUBLIC_NOTICE") {
    return "notices";
  }

  return "tenders";
};

const requireAdmin = async (): Promise<
  | { ok: true }
  | { ok: false; error: string }
> => {
  const session = await getAdminSession();

  if (!session || (session.role !== "ADMIN" && session.role !== "SYSTEM")) {
    return { ok: false, error: "Unauthorized." };
  }

  return { ok: true };
};

const parseOfficialUpdatePayload = (
  payload: CreateOfficialUpdatePayload,
): { ok: true; data: ParsedOfficialUpdateData } | { ok: false; error: string } => {
  const title = (payload.title ?? "").trim();
  const description = (payload.description ?? "").trim();
  const linkUrl = (payload.linkUrl ?? "").trim();

  if (!title) {
    return { ok: false, error: "Title is required." };
  }

  if (!description) {
    return { ok: false, error: "Description is required." };
  }

  const eventDate = new Date(payload.eventDate);

  if (Number.isNaN(eventDate.getTime())) {
    return { ok: false, error: "Valid event date is required." };
  }

  let parsedDeadline: Date | null = null;

  if (payload.deadline) {
    const deadline = new Date(payload.deadline);

    if (Number.isNaN(deadline.getTime())) {
      return { ok: false, error: "Deadline date is invalid." };
    }

    parsedDeadline = deadline;
  }

  return {
    ok: true,
    data: {
      category: payload.category,
      title,
      description,
      eventDate,
      deadline: parsedDeadline,
      status: payload.status ?? null,
      linkUrl: linkUrl || null,
      isActive: payload.isActive ?? true,
    },
  };
};

export async function getOfficialUpdatesForPublicAction(): Promise<OfficialUpdatesByTab> {
  const rows = await prisma.official_update.findMany({
    where: { isActive: true },
    orderBy: [{ eventDate: "desc" }, { createdAt: "desc" }],
    take: 100,
  });

  const grouped: OfficialUpdatesByTab = {
    whatsNew: [],
    news: [],
    notices: [],
    tenders: [],
  };

  for (const row of rows) {
    const normalized = normalizeRecord(row);
    const tab = mapCategoryToTab(normalized.category);
    grouped[tab].push(normalized);
  }

  return grouped;
}

export async function getOfficialUpdatesForAdminAction(): Promise<OfficialUpdateRecord[]> {
  const auth = await requireAdmin();

  if (!auth.ok) {
    return [];
  }

  const rows = await prisma.official_update.findMany({
    orderBy: [{ createdAt: "desc" }],
    take: 200,
  });

  return rows.map(normalizeRecord);
}

export async function createOfficialUpdateAction(
  payload: CreateOfficialUpdatePayload,
): Promise<ActionResult> {
  const auth = await requireAdmin();

  if (!auth.ok) {
    return { success: false, error: auth.error };
  }
  const parsed = parseOfficialUpdatePayload(payload);

  if (!parsed.ok) {
    return { success: false, error: parsed.error };
  }

  await prisma.official_update.create({
    data: parsed.data,
  });

  revalidatePath("/");
  revalidatePath("/dashboard");

  return { success: true, message: "Official update created successfully." };
}

export async function updateOfficialUpdateAction(
  id: number,
  payload: CreateOfficialUpdatePayload,
): Promise<ActionResult> {
  const auth = await requireAdmin();

  if (!auth.ok) {
    return { success: false, error: auth.error };
  }

  const parsed = parseOfficialUpdatePayload(payload);

  if (!parsed.ok) {
    return { success: false, error: parsed.error };
  }

  const existing = await prisma.official_update.findUnique({ where: { id } });

  if (!existing) {
    return { success: false, error: "Official update not found." };
  }

  await prisma.official_update.update({
    where: { id },
    data: parsed.data,
  });

  revalidatePath("/");
  revalidatePath("/dashboard");

  return { success: true, message: "Official update updated successfully." };
}

export async function deleteOfficialUpdateAction(id: number): Promise<ActionResult> {
  const auth = await requireAdmin();

  if (!auth.ok) {
    return { success: false, error: auth.error };
  }

  await prisma.official_update.delete({
    where: { id },
  });

  revalidatePath("/");
  revalidatePath("/dashboard");

  return { success: true, message: "Official update deleted." };
}

export async function toggleOfficialUpdateStatusAction(
  id: number,
  isActive: boolean,
): Promise<ActionResult> {
  const auth = await requireAdmin();

  if (!auth.ok) {
    return { success: false, error: auth.error };
  }

  await prisma.official_update.update({
    where: { id },
    data: { isActive },
  });

  revalidatePath("/");
  revalidatePath("/dashboard");

  return {
    success: true,
    message: isActive
      ? "Official update marked as active."
      : "Official update marked as inactive.",
  };
}
