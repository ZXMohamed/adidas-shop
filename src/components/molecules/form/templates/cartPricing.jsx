import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import cart from "../../../../data/cart.json";
import { useEffect, useMemo } from "react";
import CurrencyIcon from "../../../atoms/currencyIcon";
import useConvertCurrency from "../../../../hooks/useConvertCurrency";
import { cn } from "../../../../lib/utils";

function CartPricing({ show, setValue}) {

    const { t } = useTranslation();

    const order = useSelector(state => state.order);

    const { convertCurrency, currency } = useConvertCurrency();
    
    const price = useMemo(() => {
        let price = 0;
        for (let id in order.order) {
            const itemPrice = order.order[id].selectedAmount * order.order[id].price;
            price += itemPrice;
        }
        return price
    }, [order.order]);
    
    useEffect(() => {
        setValue("selected", Object.keys(order.order).length,{ shouldValidate: true });
        setValue("price", price,{ shouldValidate: true });
        setValue("shipping", cart.shipping,{ shouldValidate: true });
        setValue("total", cart.shipping + price,{ shouldValidate: true });
        setValue("currency", currency,{ shouldValidate: true });
        setValue("paymentMethod", cart.paymentMethod,{ shouldValidate: true });
    }, [order.order]);

    return (
        <section className={cn(`w-full flex flex-col gap-5 sm:gap-10 text-white`, show ? "flex" : "hidden")} >
            <section className="flex justify-between items-center flex-wrap border-b">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.selected`)}</h2>
                <h3 className="max-sm:text-[14px]">{ Object.keys(order.order).length}</h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.price`)}</h2>
                <h3 className="max-sm:text-[14px]">{convertCurrency(price).amount} <bdi><CurrencyIcon currency={currency}/></bdi></h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.shipping`)}</h2>
                <h3 className="max-sm:text-[14px]">{convertCurrency(cart.shipping).amount} <bdi><CurrencyIcon currency={currency}/></bdi></h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.total`)}</h2>
                <h3 className="max-sm:text-[14px]">{convertCurrency(cart.shipping + price).amount} <bdi><CurrencyIcon currency={currency}/></bdi></h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.paymentMethod`)}</h2>
                <h3 className="max-sm:text-[14px]">{cart.paymentMethod}</h3>
            </section>
        </section>
    )
}


export default CartPricing;