import { useMemo, useRef } from "react";
import OrdersItem from "../molecules/ordersItem";
import Loading from "../atoms/loading";
import { useTranslation } from "react-i18next";
import { useGetNextOrdersInfiniteQuery } from "../../state/server/order";
import useUser from "../../hooks/useUser";
import Label from "../atoms/label";


function UserOrders({selectOrder}) {

    const { t } = useTranslation(); 
    
    const { user } = useUser();
    
    const { fetchNextPage, hasNextPage, isError: ordersError, isFetching: ordersFetching, isSuccess: ordersSuccess, data: ordersData, error: ordersErrorMessage } = useGetNextOrdersInfiniteQuery({ user: user.id, count: 7 });
    
    const items = useMemo(() => Object.assign({}, ...ordersData?.pages || []), [ordersData]);
    const itemsIds = useMemo(() => Object.keys(items).reverse(), [items]);
    
    const ordersPool = useRef();
    
    const fetchOnScrollDown = (e) => {
        const reachDown = (e.target.scrollHeight - e.target.clientHeight - e.target.scrollTop) < 5;
        
        if (reachDown && hasNextPage) {
            fetchNextPage()
        }
    }

    return (
        <section className="orders flex flex-col gap-y-5 h-[580px]">
            <section className="p-2 text-white flex ">
                { ordersError && <Label title={t(`label.error.title`)} message={ordersErrorMessage} className={"bg-error"}/> }
                { (ordersSuccess && itemsIds.length == 0) && <span className="m-auto">{ t(`orders.empty`) }</span> }
            </section>
            <section ref={ ordersPool } className="h-[500px] overflow-y-scroll" onScroll={fetchOnScrollDown}>
                { ordersSuccess && itemsIds.map((id) => {
                    return <OrdersItem
                        key={ id }
                        id={ id }
                        data={ { ...items[id], id} }
                        onClick={ () => selectOrder({ id, ...items[id] }) }
                    />
                })
            }
            </section>
            <section className="flex justify-center w-full text-white">
                { ordersFetching && <Loading /> }
                { (!ordersFetching && !hasNextPage) && <span >{ t(`orders.noMore`) }</span> }
            </section>
        </section>
    )
}

export default UserOrders;