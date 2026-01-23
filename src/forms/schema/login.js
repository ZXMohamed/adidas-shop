import zod from 'zod';
import { rules } from '../rules';


export const loginSchema =(t)=> zod.object(
    {
        email: zod
            .string()
            .email({ message: t(`formMsgs.invalid`) }),
        password: zod
            .string()
            .regex(rules.passwordPattern, { message: t(`formMsgs.invalidPassword`) }),
        rememberMe: zod.boolean().optional(),
    }
)