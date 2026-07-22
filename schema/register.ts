import * as v from "valibot";

export const registerSchema = v.object({
  name: v.pipe(v.string(), v.trim(), v.minLength(2, "Name must be at least 2 characters.")),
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

export type RegisterFormValues = v.InferOutput<typeof registerSchema>;