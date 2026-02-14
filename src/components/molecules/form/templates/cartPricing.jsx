import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import cart from "../../../../data/cart.json";
import { useEffect, useMemo } from "react";
import { CircleX } from "lucide-react";
import CurrencyIcon from "../../../atoms/currencyIcon";
import { convertCurrency } from "../../../../features/currency/actions";

function CartPricing({ show, errors, setValue}) {

    const { t } = useTranslation();

    const order = useSelector(state => state.order);

    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);
    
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
        setValue("currency", selectedCurrency,{ shouldValidate: true });
        setValue("paymentMethod", cart.paymentMethod,{ shouldValidate: true });
    }, [order.order]);

    return (
        <section className={`w-full flex flex-col gap-5 sm:gap-10 text-white ${show ? "flex" : "hidden"}`} >
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.selected`)}</h2>
                <h3 className="max-sm:text-[14px]">{ Object.keys(order.order).length}</h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.price`)}</h2>
                <h3 className="max-sm:text-[14px]">{convertCurrency(rates[selectedCurrency], price)} <CurrencyIcon currency={selectedCurrency}/></h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.shipping`)}</h2>
                <h3 className="max-sm:text-[14px]">{convertCurrency(rates[selectedCurrency],cart.shipping)} <CurrencyIcon currency={selectedCurrency}/></h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.total`)}</h2>
                <h3 className="max-sm:text-[14px]">{convertCurrency(rates[selectedCurrency],cart.shipping + price)} <CurrencyIcon currency={selectedCurrency}/></h3>
            </section>
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2 className="max-sm:text-[16px]">{t(`form.inputs.paymentMethod`)}</h2>
                <h3 className="max-sm:text-[14px]">{cart.paymentMethod}</h3>
            </section>
        </section>
    )
}


export default CartPricing;