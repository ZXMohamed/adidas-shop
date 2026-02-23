import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { addToCart, isInCart, removeFromCart } from "../../features/products/actions";


const cart = createApi({
    reducerPath: "cart",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        isInCart: builder.query({
            async queryFn({ id, user }) {
                try {
                    const res = await isInCart(id, user);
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
            },
            providesTags: (result, error, path) => [{ type: 'cart', id: path }],
        }),
        addToCart: builder.mutation({
            async queryFn({ id, user }) {
                try {
                    const res = addToCart(id, user);
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res)
                            return { data: { success: true } }
                        else
                            throw "check params"
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'cart', id: path }],
        }),
        removeFromCart: builder.mutation({
            async queryFn({id, user}){
                try {
                    const res = removeFromCart(id, user);
                    if (res.error) {
                        throw res.error;
                    } else {
                        if (res)
                            return { data: { success: true } }
                        else
                            throw "check params"
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'cart', id: path }],
        })
    })
});


export const { useLazyIsInCartQuery, useAddToCartMutation, useRemoveFromCartMutation } = cart;
export const cartReducers = cart.reducer;
export const cartMiddleware = cart.middleware;
export default cart;