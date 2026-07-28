const { z } = require("zod");

const signupSchema = z.object({
  userName: z
    .string({ required_error: "UserName is required" })
    .trim()
    .min(3, { message: "Username must contain minimum three charactor required" })
    .max(225, { message: "Username must contain maximum 255 characher allowed" }),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email address" })
    .min(3, { message: "Email must contain minimum three charactor required" })
    .max(225, { message: "Email must contain maximum 255 characher allowed" }),
  phone: z
    .string({ required_error: "Phone is required" })
    .trim()
    .min(10, { message: "Phone number atleast contain 10 charactor" })
    .max(20, { message: "Phone number contain maximum 20 characher allowed" }),
  password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must contain minimum 6 charactor" })
    .max(1024, {
      message: "Password must contain maximum 1024 characher allowed",
    }),
  isAdmin: z
    .boolean({ required_error: "Admin status is required" })
    .default(false),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email address" })
    .min(3, { message: "Email must contain minimum three charactor required" })
    .max(225, { message: "Email must contain maximum 255 characher allowed" }),
  password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must contain minimum 6 charactor" })
    .max(1024, {
      message: "Password must contain maximum 1024 characher allowed",
    }),
});

const updateUserSchema = z.object({
  _id: z
    .string({ required_error: "userId is required" }),
  username: z
    .string({ required_error: "Username is required" })
    .trim()
    .min(3, { message: "Username must contain at least three characters" })
    .max(255, { message: "Username must contain a maximum of 255 characters" }),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email address" })
    .min(3, { message: "Email must contain at least three characters" })
    .max(255, { message: "Email must contain a maximum of 255 characters" }),
  phone: z
    .string({ required_error: "Phone number is required" })
    .trim()
    .min(10, { message: "Phone number must contain at least 10 characters" })
    .max(20, { message: "Phone number must contain a maximum of 20 characters" }),
  password: z
    .string({ required_error: "Password is required" })
    .trim()
    .min(6, { message: "Password must contain at least 6 characters" })
    .max(1024, {
      message: "Password must contain a maximum of 1024 characters",
    }),
  isAdmin: z.boolean({ required_error: "Admin status is required" }),
  __v: z.number().int().nonnegative()
});

module.exports = { signupSchema, loginSchema, updateUserSchema };
