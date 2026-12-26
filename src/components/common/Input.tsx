import type { InputHTMLAttributes } from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function Input({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <input
        {...props}
        id={id}
        className={`
          w-full rounded-lg border bg-white
          px-4 py-2.5 outline-none
          focus:border-indigo-500 focus:ring-2
          focus:ring-indigo-100
          ${error ? "border-red-500" : "border-slate-300"}
          ${className}
        `}
      />

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}