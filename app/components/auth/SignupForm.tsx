"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSignupForm } from "../../hooks/useSignupForm";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

const signupSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Email must be valid"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export function SignupForm() {
  const { submit, loading, error } = useSignupForm();
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  });

  return (
    <form
      className="space-y-3"
      onSubmit={handleSubmit(async (values) => {
        setSubmitError(null);
        try {
          await submit(values);
          router.push("/dashboard");
        } catch (requestError) {
          setSubmitError(requestError instanceof Error ? requestError.message : "Signup failed");
        }
      })}
    >
      <Input {...register("fullName")} placeholder="Full name" required />
      {errors.fullName ? <p className="text-xs text-red-600">{errors.fullName.message}</p> : null}

      <Input {...register("email")} type="email" placeholder="Email" required />
      {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}

      <Input {...register("password")} type="password" placeholder="Password" minLength={8} required />
      {errors.password ? <p className="text-xs text-red-600">{errors.password.message}</p> : null}

      {error || submitError ? <p className="text-xs text-red-600">{error ?? submitError}</p> : null}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
