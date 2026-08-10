"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { Input } from "antd";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Resolver } from "react-hook-form";
import { useForm, FormProvider, Controller } from "react-hook-form";
import { TaxtInput } from "@/components/forms/inputfields/textinput";
import { getAdminSessionAction } from "@/actions/admin-dashboard";
import {
  otpLoginSchema,
  passwordLoginSchema,
  type OtpLoginFormValues,
  type PasswordLoginFormValues,
} from "@/schema/admin-login";
import { adminLoginAction } from "@/actions/login";

type LoginMethod = "password" | "otp";

export default function AdminPage() {
  const router = useRouter();
  const [loginMethod, setLoginMethod] = useState<LoginMethod>("password");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState<string>("");
  const [responseError, setResponseError] = useState<string>("");

  useEffect(() => {
    const checkAdminSession = async () => {
      try {
        const session = await getAdminSessionAction();

        if (session && (session.role === "ADMIN" || session.role === "SYSTEM")) {
          router.replace("/dashboard");
        }
      } catch {
        // If session check fails, keep user on login page.
      }
    };

    void checkAdminSession();
  }, [router]);

  const passwordForm = useForm<PasswordLoginFormValues>({
    resolver: valibotResolver(
      passwordLoginSchema,
    ) as Resolver<PasswordLoginFormValues>,
    defaultValues: {
      mobileNumber: "",
      password: "",
    },
  });

  const otpForm = useForm<OtpLoginFormValues>({
    resolver: valibotResolver(otpLoginSchema) as Resolver<OtpLoginFormValues>,
    defaultValues: {
      mobileNumber: "",
      otp: "",
    },
  });

  const submitLogin = async (payload: {
    method: LoginMethod;
    mobileNumber: string;
    password?: string;
    otp?: string;
  }) => {
    setIsSubmitting(true);
    setResponseError("");
    setResponseMessage("");

    try {
      const result = await adminLoginAction(payload);

      if (!result.success) {
        setResponseError(result.error ?? "Login failed. Please try again.");
        return;
      }

      setResponseMessage(result.message ?? "Login successful.");

      router.push("/dashboard");
    } catch {
      setResponseError(
        "Unable to process login right now. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const onPasswordSubmit = (values: PasswordLoginFormValues) => {
    void submitLogin({
      method: "password",
      mobileNumber: values.mobileNumber,
      password: values.password,
    });
  };

  const onOtpSubmit = (values: OtpLoginFormValues) => {
    void submitLogin({
      method: "otp",
      mobileNumber: values.mobileNumber,
      otp: values.otp,
    });
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-300 bg-white shadow-sm">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-slate-200">
              <Image
                src="/pcc_logo.jpg"
                alt="PCC Logo"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Pollution Control Committee
              </p>
              <p className="text-xs text-slate-600">Admin Access Portal</p>
            </div>
          </div>
          <div className="text-xs font-medium text-slate-600">
            Secure Sign In
          </div>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-10 md:grid-cols-2 md:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
            Admin Login
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
            Login with Mobile Number
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Select your preferred login method and continue to the admin
            dashboard.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setLoginMethod("password");
                setResponseMessage("");
                setResponseError("");
              }}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                loginMethod === "password"
                  ? "bg-white text-green-700 shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMethod("otp");
                setResponseMessage("");
                setResponseError("");
              }}
              className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                loginMethod === "otp"
                  ? "bg-white text-green-700 shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              OTP
            </button>
          </div>

          {loginMethod === "password" ? (
            <FormProvider {...passwordForm}>
              <form
                className="mt-6 space-y-5"
                onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
              >
                <TaxtInput<PasswordLoginFormValues>
                  name="mobileNumber"
                  title="Mobile Number"
                  placeholder="Enter 10-digit mobile number"
                  required
                  maxlength={10}
                  onlynumber
                />

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Password
                    <span className="text-rose-500">*</span>
                  </label>
                  <Controller
                    control={passwordForm.control}
                    name="password"
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <div className="relative">
                          <Input
                            type={showPassword ? "text" : "password"}
                            status={error ? "error" : undefined}
                            className="w-full"
                            value={field.value}
                            onChange={field.onChange}
                            placeholder="Enter your password"
                            size="large"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          >
                            {showPassword ? "Hide" : "Show"}
                          </button>
                        </div>
                        {error && (
                          <p className="text-xs text-red-500">{error.message?.toString()}</p>
                        )}
                      </>
                    )}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  {isSubmitting ? "Logging in..." : "Login with Password"}
                </button>
              </form>
            </FormProvider>
          ) : (
            <FormProvider {...otpForm}>
              <form
                className="mt-6 space-y-5"
                onSubmit={otpForm.handleSubmit(onOtpSubmit)}
              >
                <TaxtInput<OtpLoginFormValues>
                  name="mobileNumber"
                  title="Mobile Number"
                  placeholder="Enter 10-digit mobile number"
                  required
                  maxlength={10}
                  onlynumber
                />

                <TaxtInput<OtpLoginFormValues>
                  name="otp"
                  title="OTP"
                  placeholder="Enter 6-digit OTP"
                  required
                  maxlength={6}
                  onlynumber
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  {isSubmitting ? "Verifying..." : "Login with OTP"}
                </button>
              </form>
            </FormProvider>
          )}

          {responseError ? (
            <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {responseError}
            </p>
          ) : null}

          {responseMessage ? (
            <p className="mt-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
              {responseMessage}
            </p>
          ) : null}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="relative h-52 w-full">
            <Image
              src="/slider/01.png"
              alt="Environmental monitoring"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 md:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Same Portal Experience
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              This admin screen follows the same visual style as your main
              portal page while adding secure dual login methods using your User
              table records.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                Mobile + Password login
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                Mobile + OTP login
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
