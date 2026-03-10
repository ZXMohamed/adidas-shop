import zod from "zod";

export const verifyEmailSchema = (t) => zod.object(
    {
        email: zod.string().email(t(`formMsgs.invalid`)),
    });
