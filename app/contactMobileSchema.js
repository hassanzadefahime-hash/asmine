import { z } from "zod";

export const contactMobileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(20, "نام نباید بیشتر از ۲۰ کاراکتر باشد"),

  emailMobile: z.string().trim().email("ایمیل واردشده معتبر نیست"),

  messageMobile: z
    .string()
    .trim()
    .min(10, "پیام باید حداقل ۱۰ کاراکتر باشد")
    .max(500, "پیام نباید بیشتر از ۵۰۰ کاراکتر باشد"),
});
