import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z.string().min(1, { message: "Name is required" }).max(100),
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .email("Please enter a valid email"),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),
    confirmPassword: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
    }
  });
