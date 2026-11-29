import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(20, "نام نباید بیشتر از ۲۰ کاراکتر باشد"),

  email: z
    .string()
    .trim()
    .email("ایمیل واردشده معتبر نیست"),

  message: z
    .string()
    .trim()
    .min(10, "پیام باید حداقل ۱۰ کاراکتر باشد")
    .max(500, "پیام نباید بیشتر از ۵۰۰ کاراکتر باشد"),
});