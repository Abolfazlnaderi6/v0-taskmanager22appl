import { z } from "zod"

export const userInfoSchema = z.object({
  firstName: z.string().min(2, "نام باید حداقل ۲ حرف باشد"),
  lastName: z.string().min(2, "نام خانوادگی باید حداقل ۲ حرف باشد"),
  age: z.coerce.number().min(10, "سن باید حداقل ۱۰ سال باشد").max(100, "سن باید حداکثر ۱۰۰ سال باشد"),
  gender: z.enum(["male", "female"], { required_error: "لطفا جنسیت خود را انتخاب کنید" }),
  phone: z.string().regex(/^09[0-9]{9}$/, "شماره تلفن معتبر نیست (مثال: 09123456789)"),
  city: z.string().min(2, "شهر باید حداقل ۲ حرف باشد"),
})

export type UserInfo = z.infer<typeof userInfoSchema>
