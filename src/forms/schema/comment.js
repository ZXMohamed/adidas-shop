import zod from 'zod';

export const commentSchema = (t) => zod.object(
    {
        comment: zod
            .string()
            .max(500, { message: t(`formMsgs.maxLength`).replace("%LENGTH%", 500) })
            .min(1, { message: t(`formMsgs.minLength`).replace("%LENGTH%", 1) })
    }
)