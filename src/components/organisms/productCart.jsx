import { useCallback, useMemo, useRef } from "react";
import { useGetNextCartProductsInfiniteQuery } from "../../state/server/cart";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../molecules/cartItem";
import Loading from "../atoms/loading";
import { orderActions } from "../../state/client/order";
import { useTranslation } from "react-i18next";
import useUser from "../../hooks/useUser";
import useConvertCurrency from "../../hooks/useConvertCurrency";
import Label from "../atoms/label";


function ProductCart() {

    const { t } = useTranslation(); 

    const { convertCurrency } = useConvertCurrency();
    
    const { user } = useUser();
    
    const { fetchNextPage, hasNextPage, isError:cartProductsError, error: cartProductsErrorMessage, isFetching:cartProductsFetching, isSuccess : cartProductsSuccess, data : cartProductsData } = useGetNextCartProductsInfiniteQuery({ user: user.id, count: 7 });
    
    const items = useMemo(() => Object.assign({}, ...cartProductsData?.pages || []), [cartProductsData]);
    const itemsIds = useMemo(() => Object.keys(items).reverse(), [items]);
    
    const order = useSelector(state => state.order);
    
    const dispatch = useDispatch();
    
    const cartPool = useRef();
    
    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }
    
    const handleOnChangeItemDetails = useCallback((id, price, stock, selectedAmount, selectedColor, selectedSize) => {
        if (stock > 0 && selectedAmount > 0 && selectedAmount <= stock && selectedColor && selectedSize) {
            dispatch(orderActions.add({ id, price, selectedAmount, selectedColor, selectedSize }));
        } else {
            dispatch(orderActions.remove({ id }));
        }
    }, [dispatch]);

    return (
        <section className="flex flex-col gap-y-5 h-[580px]">
            <section className="p-2 text-white flex justify-center">
                { (cartProductsSuccess && itemsIds.length == 0) && <span >{ t(`cart.empty`) }</span> }
                { cartProductsError && <Label title={t(`label.error.title`)} message={ cartProductsErrorMessage } className="bg-error"/> }
            </section>
            <section ref={ cartPool } className="h-[500px] overflow-y-scroll overflow-x-hidden" onScroll={fetchOnScrollDown}>
                { cartProductsSuccess && itemsIds.map((id) => {
                    const { amount, currency } = convertCurrency(items[id].price);
                    return <CartItem
                        key={ id }
                        user={ user.id }
                        id={ id }
                        name={ items[id].name }
                        colors={ items[id].color }
                        sizes={ items[id].size }
                        stock={ items[id].stock }
                        photos={ items[id].photos }
                        price={ amount }
                        currency={ currency }
                        isInCart={ Object.hasOwn(order.order, id) }
                        onChange={ handleOnChangeItemDetails }
                    />})
                }
            </section>
            <section className="flex justify-center w-full text-white">
                { cartProductsFetching && <Loading /> }
                { (!cartProductsFetching && !hasNextPage) && <span >{ t(`cart.noMore`) }</span> }
            </section>
        </section>
    )
}

export default ProductCart;