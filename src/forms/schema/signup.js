import zod from "zod";
import { rules } from "../rules"

export const signupSchema = (t) => zod.object(
    {
        firstName: zod.string()
            .min(rules.nameMin, t(`formMsgs.minLength`).replace("%Length%", rules.nameMin))
            .max(rules.nameMax, t(`formMsgs.maxLength`).replace("%Length%", rules.nameMax)),
        
        lastName: zod.string()
            .min(rules.nameMin, t(`formMsgs.minLength`).replace("%Length%", rules.nameMin))
            .max(rules.nameMax, t(`formMsgs.maxLength`).replace("%Length%", rules.nameMax)),
        
        age: zod.string()
            .refine((age) => parseInt(age) >= rules.ageMin && parseInt(age) <= rules.ageMax, {
                message: t(`formMsgs.range`).replace("%Min%", rules.ageMin).replace("%Max%", rules.ageMax),
            })
            .optional(),
        
        gender: zod.string().optional(),
        
        country: zod.string().optional(),
        
        state: zod.string().optional(),
        
        email: zod.string().email(t(`formMsgs.invalid`)),
        
        password: zod.string()
            .regex(rules.passwordPattern, { message: t(`formMsgs.invalidPassword`) }),//the password length shouldn't be less than 6 letters contains at last 1 upper case character and number
        
        confirmPassword: zod.string(),
        
        photo: zod.instanceof(File)
            .refine((file) => file.type.startsWith("image/"), {
                message: t(`formMsgs.fileType`).replace("%Type%", "image"),
            })
            .refine((file) => file.size <= 5 * 1024 * 1024, {
                message: t(`formMsgs.fileSize`).replace("%Size%", rules.userPhotoMaxSizeMB),
            })
            .nullable()
            .optional()
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: t(`formMsgs.passwordMatching`),
        path: ["confirmPassword"],
    });
