"use server";

import prisma from "@/prisma/database";
import type { RegisterFormValues } from "@/schema/register";

type RegisterActionResult = {
  success: boolean;
  message?: string;
  error?: string;
};

export async function registerUserAction(
  values: RegisterFormValues,
): Promise<RegisterActionResult> {
  try {
    const name = values.name.trim();
    const mobile = values.mobileNumber.trim();
    const password = values.password;

    if (name.length < 2) {
      return { success: false, error: "Name must be at least 2 characters." };
    }

    if (!/^\d{10}$/.test(mobile)) {
      return { success: false, error: "Enter a valid 10-digit mobile number." };
    }

    if (password.length < 6) {
      return {
        success: false,
        error: "Password must be at least 6 characters.",
      };
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        mobile,
      },
    });

    if (existingUser) {
      return {
        success: false,
        error: "A user with this mobile number already exists.",
      };
    }

    await prisma.user.create({
      data: {
        name,
        mobile,
        password,
      },
    });

    return { success: true, message: "User registered successfully." };
  } catch {
    return { success: false, error: "Unable to register user at the moment." };
  }
}
