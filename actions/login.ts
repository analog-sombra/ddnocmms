"use server";

import prisma from "@/prisma/database";
import { setAdminSession } from "@/utils/admin-session";

type LoginMethod = "password" | "otp";

type LoginPayload = {
  method: LoginMethod;
  mobileNumber: string;
  password?: string;
  otp?: string;
};

type LoginActionResult = {
  success: boolean;
  message?: string;
  error?: string;
  user?: {
    id: unknown;
    name: string;
    mobileNumber: string;
  };
};

export async function adminLoginAction(
  payload: LoginPayload,
): Promise<LoginActionResult> {
  try {
    const method = payload.method;
    const mobileNumber = (payload.mobileNumber ?? "").trim();

  

    const user = await prisma.user.findFirst({
      where: {
        mobile: mobileNumber,
      },
    });

    if (!user) {
      return {
        success: false,
        error: "User not found for this mobile number.",
      };
    }

    if (user.role !== "ADMIN" && user.role !== "SYSTEM") {
      return {
        success: false,
        error: "You do not have admin access.",
      };
    }

    if (method === "password") {
      const password = payload.password ?? "";
      const storedPassword = user.password ?? "";

      if (!storedPassword || password !== storedPassword) {
        return { success: false, error: "Invalid password." };
      }
    }

    if (method === "otp") {
      const otp = payload.otp ?? "";
      const storedOtp = user.otp ?? "";

      if (!storedOtp || otp !== storedOtp) {
        return { success: false, error: "Invalid OTP." };
      }
    }

    await setAdminSession({
      userId: user.id,
      name: user.name ?? "User",
      mobileNumber: user.mobile,
      role: user.role,
      loggedInAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: "Login successful.",
      user: {
        id: user.id,
        name: user.name ?? "User",
        mobileNumber: user.mobile,
      },
    };
  } catch {
    return { success: false, error: "Unable to complete login at the moment." };
  }
}
