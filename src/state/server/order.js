import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { sendOrder } from "../../features/orders/action";
import cart from "./cart";

const orders = createApi({
    reducerPath: "orders",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        sendOrder: builder.mutation({
            async queryFn({ user, order, orderInfo }) {
                try {
                    const sendObject = await sendOrder(user, order, orderInfo); 
                    if (sendObject) {
                        const { id, order, res } = sendObject; console.log(id, order);
                        return { data: { id, order } }
                    } else {
                        throw "check params"
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    //*when send order the cart products stock value should be updated
                    await queryFulfilled;
                    dispatch(cart.util.invalidateTags(['update']));
                } catch { 

                }
            },
        }),
    })
});

export const {useSendOrderMutation } = orders;
export const ordersReducers = orders.reducer;
export const ordersMiddleware = orders.middleware;
export default orders;