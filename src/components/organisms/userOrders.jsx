import { useMemo, useRef } from "react";
import { ListX, X } from "lucide-react";
import { useGetNextCartProductsInfiniteQuery } from "../../state/server/cart";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../molecules/cartItem";
import Loading from "../atoms/loading";
import { convertCurrency } from "../../features/currency/actions";
import CurrencyIcon from "../atoms/currencyIcon";
import { orderActions } from "../../state/client/order";
import { useTranslation } from "react-i18next";
import { useGetNextOrdersInfiniteQuery } from "../../state/server/order";

function UserOrders() {

    const { t } = useTranslation(); 

    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);
    
    const user = useSelector((state) => state.user );
    
    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextOrdersInfiniteQuery({ user: user.id, count: 7 });console.log(data);
    
    const items = useMemo(() => Object.assign({}, ...data?.pages || []), [data]);
    
    const order = useSelector(state => state.order);
    
    const dispatch = useDispatch();
    
    const cartPool = useRef();
    
    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }
    
    const onChange = (id, price, stock, selectedAmount, selectedColor, selectedSize) => {
        if (stock > 0 && selectedAmount > 0 && selectedAmount <= stock && selectedColor && selectedSize) {
            dispatch(orderActions.add({id, price, selectedAmount, selectedColor, selectedSize}));
        } else {
            dispatch(orderActions.remove({ id }));
        }
    }

    return (
        <section className="flex flex-col gap-y-5 h-[580px]">
            <section className="p-2 text-white flex justify-center">
                { isFetching && <Loading /> }
                { (isSuccess && Object.keys(items).length == 0) && <span >{ t(`cart.empty`) }</span> }
                { isError && <ListX size={50}/>}
            </section>
            <section ref={ cartPool } className="h-[500px] overflow-y-scroll" onScroll={fetchOnScrollDown}>
                { isSuccess && Object.keys(items).reverse().map((id) => <CartItem key={id} user={user.id} id={ id} name={items[id].name} colors={items[id].color} sizes={items[id].size} stock={items[id].stock} photos={items[id].photos} price={ convertCurrency(rates[selectedCurrency], items[id].price) } currency={<CurrencyIcon currency={selectedCurrency}/> } isInCart={Object.hasOwn(order.order,id)} onChange={onChange} />)}
            </section>
            <section className="flex justify-center w-full text-white">
                { !hasNextPage && <span >{ t(`cart.noMore`) }</span> }
            </section>
        </section>
    )
}

export default UserOrders;