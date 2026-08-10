"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useState } from "react";
import type { Resolver } from "react-hook-form";
import { useForm, FormProvider } from "react-hook-form";
import { registerSchema, type RegisterFormValues } from "@/schema/register";
import { registerUserAction } from "@/actions/register";
import { TaxtInput } from "@/components/forms/inputfields/textinput";

export default function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMessage, setResponseMessage] = useState<string>("");
  const [responseError, setResponseError] = useState<string>("");

  const registerForm = useForm<RegisterFormValues>({
    resolver: valibotResolver(registerSchema) as Resolver<RegisterFormValues>,
    defaultValues: {
      name: "",
      mobileNumber: "",
      password: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsSubmitting(true);
    setResponseError("");
    setResponseMessage("");

    try {
      const result = await registerUserAction(values);

      if (!result.success) {
        setResponseError(
          result.error ?? "Registration failed. Please try again.",
        );
        return;
      }

      setResponseMessage(result.message ?? "User registered successfully.");
      registerForm.reset();
    } catch {
      setResponseError(
        "Unable to process registration right now. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 md:px-6">
      <section className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
          Register User
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
          Create New User
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Add a user using full name, mobile number, and password.
        </p>

        <FormProvider {...registerForm}>
          <form className="mt-6" onSubmit={registerForm.handleSubmit(onSubmit)}>
            <TaxtInput<RegisterFormValues>
              name="name"
              title="Full Name"
              placeholder="Enter full name"
              required
            />
            <div className="h-4"></div>

            <TaxtInput<RegisterFormValues>
              name="mobileNumber"
              title="Mobile Number"
              placeholder="Enter 10-digit mobile number"
              required
              maxlength={10}
              onlynumber
            />
            <div className="h-4"></div>

            <TaxtInput<RegisterFormValues>
              name="password"
              title="Password"
              placeholder="Enter password"
              required
            />
            <div className="h-4"></div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? "Creating user..." : "Create User"}
            </button>
          </form>
        </FormProvider>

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
      </section>
    </main>
  );
}
