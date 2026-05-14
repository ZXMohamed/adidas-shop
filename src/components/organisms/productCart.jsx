import { useMemo, useRef } from "react";
import { useGetNextCartProductsInfiniteQuery } from "../../state/server/cart";
import CartItem from "../molecules/cartItem";
import Loading from "../atoms/loading";
import { useTranslation } from "react-i18next";
import useUser from "../../hooks/useUser";
import useConvertCurrency from "../../hooks/useConvertCurrency";
import Label from "../atoms/label";
import useOrder from "../../hooks/useOrder";
import FadeInUpScale from "../../animation/fadeInUpScale";


function ProductCart() {

    const { t } = useTranslation(); 

    const { convertCurrency } = useConvertCurrency();
    
    const { user } = useUser();
    
    const { fetchNextPage, hasNextPage, isError:cartProductsError, error: cartProductsErrorMessage, isFetching:cartProductsFetching, isSuccess : cartProductsSuccess, data : cartProductsData } = useGetNextCartProductsInfiniteQuery({ user: user.id, count: 7 });
    
    const items = useMemo(() => Object.assign({}, ...cartProductsData?.pages || []), [cartProductsData]);
    const itemsIds = useMemo(() => Object.keys(items).reverse(), [items]);
    
    const { order, onChangeItemDetails } = useOrder();

    const cartPool = useRef();
    
    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }
    

    return (
        <section className="flex flex-col gap-y-5 h-[580px]">
            <section className="p-2 text-white flex justify-center">
                { (cartProductsSuccess && itemsIds.length == 0) && <span >{ t(`cart.empty`) }</span> }
                { cartProductsError && <Label title={t(`label.error.title`)} message={ cartProductsErrorMessage } className="bg-error"/> }
            </section>
            <section ref={ cartPool } className="h-[500px] overflow-y-scroll overflow-x-hidden" onScroll={fetchOnScrollDown}>
                { cartProductsSuccess && itemsIds.map((id) => {
                    const { amount, currency } = convertCurrency(items[id].price);
                    return (
                        <FadeInUpScale key={ id }>
                            <CartItem
                                data={{...items[id], id, price: amount }}
                                currency={ currency }
                                isInCart={ Object.hasOwn(order.order, id) }
                                user={ user.id }
                                onChange={ onChangeItemDetails }
                            />
                        </FadeInUpScale>
                    )
                })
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