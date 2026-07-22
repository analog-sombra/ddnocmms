import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "ddnocmms_admin_session";

type AdminSessionPayload = {
  userId: number;
  name: string;
  mobileNumber: string;
  role: "SYSTEM" | "ADMIN" | "USER";
  loggedInAt: string;
};

const encodeSession = (payload: AdminSessionPayload): string => {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
};

const decodeSession = (value: string): AdminSessionPayload | null => {
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as Partial<AdminSessionPayload>;

    if (
      typeof parsed.userId !== "number" ||
      typeof parsed.name !== "string" ||
      typeof parsed.mobileNumber !== "string" ||
      (parsed.role !== "SYSTEM" && parsed.role !== "ADMIN" && parsed.role !== "USER") ||
      typeof parsed.loggedInAt !== "string"
    ) {
      return null;
    }

    return parsed as AdminSessionPayload;
  } catch {
    return null;
  }
};

export async function setAdminSession(payload: AdminSessionPayload): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set({
    name: ADMIN_SESSION_COOKIE,
    value: encodeSession(payload),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({
    name: ADMIN_SESSION_COOKIE,
    path: "/",
  });

  // Fallback to ensure browsers drop the cookie immediately.
  cookieStore.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    // secure: process.env.NODE_ENV === "production",
    secure: false,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const rawValue = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!rawValue) {
    return null;
  }

  return decodeSession(rawValue);
}

export type { AdminSessionPayload };
