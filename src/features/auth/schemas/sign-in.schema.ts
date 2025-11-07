import { z } from "zod";

export const signInSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email("Please enter a valid email"),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" }),
});
