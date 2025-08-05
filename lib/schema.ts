import { EMAIL_REGEX } from "@/utils/constant";
import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .regex(EMAIL_REGEX, { message: "Invalid email format" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" }),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;

export const registerSchema = loginSchema;
export type RegisterSchemaType = z.infer<typeof registerSchema>;

export const createBolgSchema = z.object({
  title: z.string().min(1, { message: "Title is required!" }),
  body: z.string().min(1, { message: "Description is required!" }),
  userId: z.number().min(1, { message: "ID is required!" }),
});

export type CreateBolgSchema = z.infer<typeof createBolgSchema>;

export const editBolgSchema = z.object({
  title: z.string().min(1, { message: "Title is required!" }),
  body: z.string().min(1, { message: "Description is required!" }),
  id: z.number().min(1, { message: "ID is required!" }),
  userId: z.number().min(1, { message: "User ID is required!" }),
});

export type EditBolgSchema = z.infer<typeof editBolgSchema>;
