import zod from "zod";
import { rules } from "../rules"
import cart from "../../data/cart.json";

export const cartSchema = (t) => zod.object(
    {
        address: zod.string()
            .min(rules.addressMin, t(`formMsgs.minLength`).replace("%Length%", rules.addressMin))
            .max(rules.addressMax, t(`formMsgs.maxLength`).replace("%Length%", rules.addressMax)),

        pinCode: zod.string()
            .regex(rules.pinPattern, t(`formMsgs.invalid`)),
        
        phone: zod.string()
            .regex(rules.phonePattern, t(`formMsgs.invalid`)),
        
        country: zod.string(t(`formMsgs.outOfOptions`)),
        
        state: zod.string(t(`formMsgs.outOfOptions`)),

        selected: zod.number().gt(0, t(`formMsgs.cartItemsNotSelected`)),
        
        price: zod.number().gt(0, t(`formMsgs.cartItemsNotSelected`)),

        shipping: zod.number().gt(0, t(`formMsgs.cartItemsNotSelected`)),

        total: zod.number().gt(cart.shipping, t(`formMsgs.cartItemsNotSelected`)),

        currency: zod.string(),

        paymentMethod: zod.string(),
    });
