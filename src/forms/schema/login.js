import zod from 'zod';

const passwordPattern = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/;

export const loginSchema =(t)=> zod.object(
    {
        email: zod
            .string()
            .email({ message: t(`formMsgs.invalid`) }),
        password: zod
            .string()
            .regex(passwordPattern, { message: t(`formMsgs.invalid`) }),
        rememberMe: zod.boolean().optional(),
    }
)