import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getNextOrders, getOrderProducts, sendOrder } from "../../features/orders/action";

const orders = createApi({
    reducerPath: "orders",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getNextOrders: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
                    const lastId = lastPage ? Object.keys(lastPage).at(0) : null
                    return lastId !== lastPageParam ? lastId : undefined;
                }
            },
            async queryFn({ queryArg: { user, count }, pageParam: position }) {
                try {
                    const res = await getNextOrders(user, count, position);
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res.exists()) {
                            return { data: res.val() }
                        } else {
                            return { data: null }
                        }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        }),
        sendOrder: builder.mutation({
            async queryFn({ user, order, orderInfo }) {
                try {
                    const sendObject = await sendOrder(user, order, orderInfo);
                    if (sendObject.error) {
                        throw sendObject.error;
                    } else {            
                        if (sendObject) {
                            const { id, order, res } = sendObject; console.log(id, order);
                            return { data: { id, order } }
                        } else {
                            throw "check params"
                        }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        }),
        getOrderProducts: builder.query({
            async queryFn({ ids }) {
                try {
                    const res = await getOrderProducts(ids);
                    if(res.error) {
                        throw res.error;
                    } else {         
                        if (res) {
                            return { data: res }
                        }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        })
    })
});

export const {useSendOrderMutation, useGetNextOrdersInfiniteQuery, useGetOrderProductsQuery } = orders;
export const ordersReducers = orders.reducer;
export const ordersMiddleware = orders.middleware;
export default orders;