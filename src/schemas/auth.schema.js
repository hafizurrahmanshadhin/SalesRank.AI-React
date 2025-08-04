import { z } from "zod";

export const signUpBasicSchema = z
  .object({
    user_name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string().min(1, "Confirm password is required"),
    role: z.enum(["sales_professional", "hiring_company"], {
      required_error: "Role is required",
    }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "Passwords do not match",
  });

export const signUpFullSchema = z.object({
  user_name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  password_confirmation: z.string().min(1, "Confirm password is required"),
  role: z.enum(["sales_professional", "hiring_company"], {
    required_error: "Role is required",
  }),
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  phone_number: z.string().min(1, "Phone number is required"),
  linkedin_profile_url: z.string().url().optional(),
  revenue_generated_year: z.coerce.number().optional(),
  revenue_generated: z.coerce.number().optional(),
  industry_experience: z.coerce.number().optional(),
  present_club_experience: z.coerce.number().optional(),
  lead_close_ratio: z.coerce.number().optional(),
});

export const signInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters long"),
});

export const sendOtpSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

//write zod schema for changedPasswordSchema
export const changedPasswordSchema = z
  .object({
    current_password: z
      .string()
      .min(6, "Current password must be at least 6 characters"),
    new_password: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    new_password_confirmation: z
      .string()
      .min(6, "Confirm new password is required"),
  })
  .refine((data) => data.new_password === data.new_password_confirmation, {
    path: ["new_password_confirmation"],
    message: "New passwords do not match",
  });
