import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { addToCart, getNextCartProducts, isInCart, removeFromCart } from "../../features/cart/actions";


const cart = createApi({
    reducerPath: "cart",
    baseQuery: fakeBaseQuery(),
    tagTypes: ['update'],
    endpoints: (builder) => ({
        getNextCartProducts: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
                    const lastId = lastPage ? Object.keys(lastPage).at(0) : null
                    return lastId !== lastPageParam ? lastId : undefined;
                }
            },
            async queryFn({ queryArg: { user, count }, pageParam: position }) {
                try {
                    const res = await getNextCartProducts(user, count, position);
                    if (res) {
                        return { data: res }
                    } else {
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
            //*when send order the cart products stock value should be updated
            providesTags: ['update'] 
        }),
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
            async onQueryStarted({ id, user }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(
                        cart.util.updateQueryData('getNextCartProducts', { user: user, count: 7 }, (draft) => {
                            console.log(draft.pageParams);
                            for (const page of draft.pages) {
                                if (page[id]) {
                                    delete page[id];
                                }
                            }
                        }
                        )
                    );
                } catch (e) {
                    console.log(e);
                    // deletion failed → do nothing
                    // optimistic updates would rollback here if you had them
                }
            }
        })
    })
});


export const { useGetNextCartProductsInfiniteQuery, useIsInCartQuery, useAddToCartMutation, useRemoveFromCartMutation } = cart;
export const cartReducers = cart.reducer;
export const cartMiddleware = cart.middleware;
export default cart;