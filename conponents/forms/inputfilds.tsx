"use client";

import type { ReactNode } from "react";
import { type FieldValues, type Path, type UseFormRegister } from "react-hook-form";

type InputFildsProps<TFormValues extends FieldValues> = {
  name: Path<TFormValues>;
  label: string;
  register: UseFormRegister<TFormValues>;
  error?: string;
  type?: "text" | "password" | "tel" | "number";
  placeholder?: string;
  autoComplete?: string;
  maxLength?: number;
  rightElement?: ReactNode;
};

export default function InputFilds<TFormValues extends FieldValues>({
  name,
  label,
  register,
  error,
  type = "text",
  placeholder,
  autoComplete,
  maxLength,
  rightElement,
}: InputFildsProps<TFormValues>) {
  const id = String(name);

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          maxLength={maxLength}
          {...register(name)}
          className={`w-full rounded-lg border border-slate-300 bg-white py-2.5 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20 ${
            rightElement ? "px-3 pr-20" : "px-3"
          }`}
        />
        {rightElement ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {rightElement}
          </div>
        ) : null}
      </div>
      {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
