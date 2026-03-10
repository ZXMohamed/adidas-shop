import zod from "zod";

export const forgetPasswordSchema = (t) => zod.object(
    {
        email: zod.string().email(t(`formMsgs.invalid`)),
    });
