import { useMemo, useRef } from "react";
import ProductCartButton from "../atoms/buttons/productCartButton";
import { X } from "lucide-react";
import { useGetNextCartProductsInfiniteQuery } from "../../state/server/cart";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../molecules/cartItem";
import Loading from "../atoms/loading";
import { convertCurrency } from "../../features/currency/actions";
import CurrencyIcon from "../atoms/currencyIcon";
import { orderActions } from "../../state/client/order";

function ProductCart() {

    const cartPool = useRef();

    const user = useSelector((state) => state.user );

    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextCartProductsInfiniteQuery({ user: user.id, count: 7 });console.log(data);

    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }

    const items = useMemo(() => Object.assign({}, ...data?.pages || []), [data]);
    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);
    

    const dispatch = useDispatch(); const d = useSelector(k=>k.order); console.log(d);

    const onAddToCart = (orderItemOptions) => {console.log(orderItemOptions);
        dispatch(orderActions.add(orderItemOptions));
    }
    
    const onRemoveFromCart = (id) => {console.log(id);
        dispatch(orderActions.remove({ id }));
    }

    return (
        <>
            <section>
                { isFetching && <Loading /> }
                { (isSuccess && Object.keys(data.pages).length == 0) && <span >No one products here yet !</span> }
                { isError && <>error</>}
            </section>
            <section className="flex justify-center w-full text-white">
                { !hasNextPage && <span >No more products !</span> }
            </section>
            <section ref={ cartPool } className="h-[580px] overflow-y-scroll" onScroll={fetchOnScrollDown}>
                { isSuccess && Object.keys(items).reverse().map((id) => <CartItem user={user.id} id={ id} name={items[id].name} colors={items[id].color} sizes={items[id].size} stock={items[id].stock} photos={items[id].photos} price={ convertCurrency(rates[selectedCurrency], items[id].price) } currency={<CurrencyIcon currency={selectedCurrency}/> } onAddToCart={onAddToCart} onRemoveFromCart={onRemoveFromCart} />)}
            </section>
        </>
    )
}

export default ProductCart;