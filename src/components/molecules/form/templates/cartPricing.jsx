import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import cart from "../../../../data/cart.json";
import { useEffect, useMemo } from "react";
import { CircleX } from "lucide-react";

function CartPricing({ show, errors, setValue}) {

    const { t } = useTranslation();

    const order = useSelector(state => state.order);
    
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
    }, [order.order]);

    return (
        <section className={`w-full flex flex-col gap-10 text-white ${show ? "flex" : "hidden"}`} >
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2>Selected : </h2>
                <h3>{ Object.keys(order.order).length}</h3>
            </section>
            {/* { errors?.selected && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.selected?.message }</span> } */}
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2>Price : </h2>
                <h3>{price}</h3>
            </section>
            {/* { errors?.price && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.price?.message }</span> } */}
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2>Shipping : </h2>
                <h3>{cart.shipping}</h3>
            </section>
            {/* { errors?.shipping && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.shipping?.message }</span> } */}
            <section className="flex justify-between items-center flex-wrap border-b-1">
                <h2>Total : </h2>
                <h3>{cart.shipping + price}</h3>
            </section>
            {/* { errors?.total && <span className="flex gap-1 text-error text-[14px]"><CircleX size={20} /> { errors?.total?.message }</span> } */}
        </section>
    )
}


export default CartPricing;