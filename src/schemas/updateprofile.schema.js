import { z } from "zod";

export const updateProfileSchema = z.object({
  avatar: z
    .any()
    .optional()
    .refine((file) => !file || file instanceof File, {
      message: "Must be a valid file",
    }),

  first_name: z.string().min(1, { message: "First name is required" }),

  last_name: z.string().min(1, { message: "Last name is required" }),

  working_role: z.string().min(1, { message: "Working role is required" }),

  country: z.string().min(1, { message: "Country is required" }),

  bio: z.string().optional(),
});
