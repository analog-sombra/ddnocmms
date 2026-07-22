import * as v from "valibot";

export const passwordLoginSchema = v.object({
  mobileNumber: v.pipe(
    v.string(),
    v.trim(),
    v.regex(/^\d{10}$/, "Enter a valid 10-digit mobile number."),
  ),
  password: v.pipe(
    v.string(),
    v.minLength(6, "Password must be at least 6 characters."),
  ),
});

export const otpLoginSchema = v.object({
  mobileNumber: v.pipe(
    v.string(),
    v.trim(),
    v.regex(/^\d{10}$/, "Enter a valid 10-digit mobile number."),
  ),
  otp: v.pipe(v.string(), v.regex(/^\d{4,6}$/, "Enter a valid OTP.")),
});

export type PasswordLoginFormValues = v.InferOutput<typeof passwordLoginSchema>;
export type OtpLoginFormValues = v.InferOutput<typeof otpLoginSchema>;
