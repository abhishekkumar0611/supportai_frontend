import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Headset } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

import { useAuth } from "../../../hooks/useAuth";
import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";

import type { RegisterRequest } from "../authTypes";
import type { ApiErrorResponse } from "../../../types/api.types";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<RegisterRequest>({
    name: "",
    email: "",
    password: "",
    organizationName: "",
  });

  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    field: keyof RegisterRequest,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Enter your full name";
    }

    if (form.organizationName.trim().length < 2) {
      nextErrors.organizationName = "Enter an organization name";
    }

    if (
      form.password.length < 8 ||
      form.password.length > 72 ||
      !/[A-Z]/.test(form.password) ||
      !/[a-z]/.test(form.password) ||
      !/[0-9]/.test(form.password)
    ) {
      nextErrors.password =
        "Use 8–72 characters with uppercase, lowercase and a number.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      await register({
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        organizationName: form.organizationName.trim(),
      });

      toast.success("Account created successfully");

      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (axios.isAxiosError<ApiErrorResponse>(error)) {
        const response = error.response?.data;

        if (response?.errors) {
          const fieldErrors: Record<string, string> = {};

          response.errors.forEach(({ field, message }) => {
            fieldErrors[field.replace(/^body\./, "")] = message;
          });

          setErrors(fieldErrors);
        }

        toast.error(response?.message || "Registration failed");
      } else {
        toast.error("Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
            <Headset size={30} />
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create your SupportAI organization
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="name"
            label="Full name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            error={errors.name}
            required
          />

          <Input
            id="email"
            label="Email address"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            error={errors.email}
            required
          />

          <Input
            id="organizationName"
            label="Organization name"
            placeholder="Enter organization name"
            value={form.organizationName}
            onChange={(e) =>
              handleChange("organizationName", e.target.value)
            }
            error={errors.organizationName}
            required
          />

          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Create a password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            error={errors.password}
            required
          />

          <Button
            type="submit"
            loading={loading}
            className="w-full"
          >
            Create account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}