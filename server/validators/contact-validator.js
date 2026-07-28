const { z } = require("zod");

const contactDataSchema = z.object({
  username: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(3, { message: "Name must contain minimum three character required" })
    .max(225, { message: "Name must contain maximum 255 character allowed" }),
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email({ message: "Invalid email address" })
    .min(3, { message: "Email must contain minimum three character required" })
    .max(225, { message: "Email must contain maximum 255 character allowed" }),
  message: z
    .string({ required_error: "Message is required" })
    .trim()
    .min(3, { message: "Message must contain minimum three character required" })
    .max(1024, { message: "Message must contain maximum 255 character allowed" }),
});

module.exports = contactDataSchema;
