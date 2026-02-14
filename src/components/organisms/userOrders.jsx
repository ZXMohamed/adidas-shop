import { useMemo, useRef } from "react";
import { ListX, X } from "lucide-react";
import { useGetNextCartProductsInfiniteQuery } from "../../state/server/cart";
import { useDispatch, useSelector } from "react-redux";
import OrdersItem from "../molecules/ordersItem";
import Loading from "../atoms/loading";
import { convertCurrency } from "../../features/currency/actions";
import CurrencyIcon from "../atoms/currencyIcon";
import { orderActions } from "../../state/client/order";
import { useTranslation } from "react-i18next";
import { useGetNextOrdersInfiniteQuery } from "../../state/server/order";
import { secondsToData } from "../../utils/date";

function UserOrders({selectOrder}) {

    const { t } = useTranslation(); 

    const { rates, selected: selectedCurrency } = useSelector(state => state.currency);
    
    const user = useSelector((state) => state.user );
    
    const { fetchNextPage, hasNextPage, isError, isFetching, isSuccess, data } = useGetNextOrdersInfiniteQuery({ user: user.id, count: 7 });console.log(data);
    
    const items = useMemo(() => Object.assign({}, ...data?.pages || []), [data]);
    
    const ordersPool = useRef();
    
    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }

    return (
        <section className="orders flex flex-col gap-y-5 h-[580px]">
            <section className="p-2 text-white flex justify-center">
                { isFetching && <Loading /> }
                { (isSuccess && Object.keys(items).length == 0) && <span >{ t(`orders.empty`) }</span> }
                { isError && <ListX size={50}/>}
            </section>
            <section ref={ ordersPool } className="h-[500px] overflow-y-scroll" onScroll={fetchOnScrollDown}>
                { isSuccess && Object.keys(items).reverse().map((id) => <OrdersItem key={ id } id={ id } itemsCount={ items[id].orderInfo.selected } date={ secondsToData(items[id].date).dateTime } total={ convertCurrency(rates[selectedCurrency], items[id].orderInfo.total) } currency={ <CurrencyIcon currency={ selectedCurrency } /> } onClick={ () => selectOrder({ id, ...items[id]})} />)}
            </section>
            <section className="flex justify-center w-full text-white">
                { !hasNextPage && <span >{ t(`orders.noMore`) }</span> }
            </section>
        </section>
    )
}

export default UserOrders;