import z from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, { error: "Name must be atleast 3 characters" }),
  email: z.email(),
  password: z
    .string()
    .min(6, { error: "Password must be at least 6 characters" })
    .regex(/[A-Z]/, {
      error: "Password must contains at least 1 uppercase letter",
    })
    .regex(/[a-z]/, {
      error: "Password must contains at least one lowercase letter",
    })
    .regex(/[0-9]/, {
      error: "Password must contains at least one number",
    })
    .regex(/[a-z]/, {
      error: "Password must contains at least one lowercase letter",
    })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Password must contains at least one special character",
    }),
});

export type RegisterSchema = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(1, { error: "Password must have at least one character" }),
});

export type LoginSchema = z.infer<typeof loginSchema>;