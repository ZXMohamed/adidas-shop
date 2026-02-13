import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getNextComments, isCommentLoved, loveComment, removeComment, removeCommentLove, sendComment } from "../../features/comments/actions";
import { sendOrder } from "../../features/cart/action";

const orders = createApi({
    reducerPath: "orders",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        // getNextComments: builder.infiniteQuery({
        //     infiniteQueryOptions: {
        //         initialPageParam: null,
        //         getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
        //             const lastId = lastPage ? Object.keys(lastPage).at(0) : null
        //             return lastId !== lastPageParam ? lastId : undefined;
        //         }
        //     },
        //     async queryFn({ queryArg: { id, count }, pageParam: position }) {
        //         try {
        //             const res = await getNextComments(id, count, position);
        //             if (res.exists()) {console.log("ss");
        //                 return { data: res.val() }
        //             } else {console.log("aa");
        //                 return { data: null }
        //             }
        //         } catch (error) {
        //             return { error: error.messages }
        //         }
        //     }
        // }),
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
            }
        }),
    })
});

export const {useSendOrderMutation } = orders;
export const ordersReducers = orders.reducer;
export const ordersMiddleware = orders.middleware;
export default orders;