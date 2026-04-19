"use client";
import MaskedInput from "@/components/MaskedInput";
import { authService } from "@/services/authService";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, FormEvent, useState } from "react";
import { z } from "zod";

type LoginForm = {
  email: string;
  password: string;
};

const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const LoginPanel = () => {
  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: "",
  });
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
      const result = loginSchema.safeParse(formData);

      if (!result.success) {
        const formattedErrors = result.error.flatten().fieldErrors;
        setFormErrors(formattedErrors as Record<string, string>);
        throw new Error("Validation Error");
      }
      console.log("Form is valid:", result.data);

      const { email, password } = result.data;
      const { error: signInError } = await authService.signIn(email, password);

      if (signInError) {
        throw new Error(signInError.message);
      }

      router.refresh();
      router.push("/transactions");
    } catch (err) {
      console.error("Login Error", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full py-5">
      <h2 className="text-4xl">Welcome Back</h2>
      <form className="w-5/6 md:w-4/5 mt-8" noValidate onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5 w-full items-center">
          <div className="flex flex-col gap-2 w-full md:w-3/5">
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

          <div className="flex flex-col gap-2 w-full md:w-3/5">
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

          <div className="flex w-full md:w-3/5 justify-end">
            <p className="cursor-pointer text-sm text-foreground/70 hover:text-primary">
              Forgot Password?
            </p>
          </div>
          <button
            type="submit"
            className="cursor-pointer bg-primary hover:bg-primary/80 px-5 py-3 md:py-2.5 w-80 mt-2 rounded-md"
          >
            Login
          </button>
        </div>
      </form>
      <div className="flex w-2/3 md:w-1/2 items-center gap-2">
        <div className="w-full h-0 border border-foreground/40" />
        <p className="text-sm text-foreground/80">OR</p>
        <div className="w-full h-0 border border-foreground/40" />
      </div>
      <button className="cursor-pointer bg-primary hover:bg-primary/80 px-5 py-3 md:py-2.5 w-80 rounded-md">
        Sign-in with Google
      </button>
      <p className="mt-8 text-sm">
        New to the platform?{" "}
        <Link
          href="/register"
          className="text-primary border-b pb-0.5 hover:text-primary/80"
        >
          Register here
        </Link>
      </p>
    </div>
  );
};

export default LoginPanel;
