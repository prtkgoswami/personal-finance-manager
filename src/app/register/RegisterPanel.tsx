"use client";
import MaskedInput from "@/components/MaskedInput";
import { authService } from "@/services/authService";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, FormEvent, useState } from "react";
import { z } from "zod";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const initialFormData: RegisterForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const registerSchema = z
  .object({
    name: z.string().min(1, "Name cannot be empty"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const RegisterPanel = () => {
  const [formData, setFormData] = useState<RegisterForm>(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const result = registerSchema.safeParse(formData);

      if (!result.success) {
        const formattedErrors = result.error.flatten().fieldErrors;
        setFormErrors(formattedErrors as Record<string, string>);
        return;
      }
      console.log("Form is valid:", result.data);

      const { email, password } = result.data;
      const { error: signUpError } = await authService.signUp(email, password);

      if (signUpError) {
        throw new Error(signUpError.message);
      }

      router.refresh();
      router.push("/email-verification");
    } catch (err) {
      console.error("Register Error", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full py-5">
      <h2 className="text-4xl">Create Account</h2>
      <form className="w-5/6 md:w-4/5 mt-8" noValidate onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5 w-full items-center">
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="name" className="text-xs font-semibold">
              Full Name
            </label>
            <input
              type="name"
              name="name"
              id="name"
              className={`focus-visible:outline-none bg-foreground/5 rounded-md border ${formErrors.name ? "border-tertiary" : "border-foreground/50 focus-visible:border-secondary"} px-4 py-3 md:py-2.5`}
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
            {formErrors.name && (
              <p className="text-xs font-semibold text-tertiary">
                {formErrors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="email" className="text-xs font-semibold">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              className={`focus-visible:outline-none bg-foreground/5 rounded-md border ${formErrors.email ? "border-tertiary" : "border-foreground/50 focus-visible:border-secondary"} px-4 py-3 md:py-2.5`}
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john.doe@sample.com"
            />
            {formErrors.email && (
              <p className="text-xs font-semibold text-tertiary">
                {formErrors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-5 md:gap-3 w-full">
            <div className="flex flex-col gap-2 w-full">
              <label htmlFor="password" className="text-xs font-semibold">
                Password
              </label>
              <MaskedInput
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                isRequired
                hasError={!!formErrors.password}
                placeholder="Enter your password"
                className="py-3 md:py-2.5"
              />
              {formErrors.password && (
                <p className="text-xs font-semibold text-tertiary">
                  {formErrors.password}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="confirmPassword"
                className="text-xs font-semibold"
              >
                Confirm Password
              </label>
              <MaskedInput
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                isRequired
                hasError={!!formErrors.confirmPassword}
                placeholder="Enter your password"
                className="py-3 md:py-2.5"
              />
              {formErrors.confirmPassword && (
                <p className="text-xs font-semibold text-tertiary">
                  {formErrors.confirmPassword}
                </p>
              )}
            </div>
          </div>
          <button
            type="submit"
            className="cursor-pointer bg-primary hover:bg-primary/80 px-5 py-3 md:py-2.5 w-80 mt-5 rounded-md"
          >
            Register
          </button>
        </div>
      </form>
      <div className="flex w-2/3 md:w-1/3 items-center gap-2">
        <div className="w-full h-0 border border-foreground/20" />
        <p className="text-xs text-foreground/80">OR</p>
        <div className="w-full h-0 border border-foreground/20" />
      </div>
      <button className="cursor-pointer bg-primary hover:bg-primary/80 px-5 py-3 md:py-2.5 w-80 rounded-md">
        Register with Google
      </button>
      <p className="mt-3 text-sm">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary border-b pb-0.5 hover:text-primary/80"
        >
          Login here
        </Link>
      </p>
    </div>
  );
};

export default RegisterPanel;
