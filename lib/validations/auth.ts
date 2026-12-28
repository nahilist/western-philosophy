import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(255, "Email cannot exceed 255 characters.");

export const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters.")
  .max(128, "Password cannot exceed 128 characters.");

export const fullNameSchema = z
  .string()
  .trim()
  .min(1, "Enter your full name.")
  .max(100, "Name cannot exceed 100 characters.");

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signupSchema = loginSchema.extend({
  full_name: fullNameSchema,
});

export const resetPasswordEmailSchema = z.object({
  email: emailSchema,
});
