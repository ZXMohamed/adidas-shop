import zod from 'zod';

const passwordPattern = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/;

export const loginSchema =(t)=> zod.object(
    {
        email: zod
            .string()
            .email({ message: t(`formMsgs.invalid`).replace("%INPUT%",t(`home.login.form.inputs.email`)) }),
        password: zod
            .string()
            .regex(passwordPattern, { message: t(`formMsgs.invalid`).replace("%INPUT%", t(`home.login.form.inputs.password`)) }),
        rememberMe: zod.boolean().optional(),
    }
)