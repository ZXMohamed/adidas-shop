import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getProductById, getProductsByLimit, search, isProductLoved, loveProduct, removeProductLove, isProductRated, setProductRate, updateProductRate, removeProductRate, getNextProducts, getNextLovedProducts } from "../../features/products/actions";


const product = createApi({
    reducerPath: "product",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getProductById: builder.query({
            async queryFn({ id }) {
                try {
                    const res = await getProductById(id);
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
        getProductsByLimit: builder.query({
            async queryFn({ limit }) {
                try {
                    const res = await getProductsByLimit(limit);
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
        }),
        getNextProducts: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
                    const lastId = lastPage ? Object.keys(lastPage).at(0) : null
                    return lastId !== lastPageParam ? lastId : undefined;
                }
            },
            async queryFn({ queryArg: { count }, pageParam: position }) {
                try {
                    const res = await getNextProducts(count, position);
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
        searchProduct: builder.query({
            async queryFn({ searchString, filter }) {
                try {
                    const res = await search(searchString, filter);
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
        //*love
        getNextLovedProducts: builder.infiniteQuery({
            infiniteQueryOptions: {
                initialPageParam: null,
                getNextPageParam: (lastPage, allPages, lastPageParam, allPageParams) => {
                    const lastId = lastPage ? Object.keys(lastPage).at(0) : null
                    return lastId !== lastPageParam ? lastId : undefined;
                }
            },
            async queryFn({ queryArg: { user, count }, pageParam: position }) {
                try {
                    const res = await getNextLovedProducts(user, count, position);
                    if (res.error) { 
                        throw res.error;
                    } else {
                        if (res) {
                            return { data: res }
                        } else {
                            return { data: null }
                        }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        }),
        isProductLoved: builder.query({
            async queryFn({ id, user }) {
                try {
                    const res = await isProductLoved(id, user);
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
            providesTags: (result, error, path) => [{ type: 'loved', id: path }],
        }),
        loveProduct: builder.mutation({
            async queryFn({ id, user }) {
                try {
                    const res = await loveProduct(id, user);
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
            invalidatesTags: (result, error, { path }) => [{ type: 'loved', id: path }],
            async onQueryStarted({ id, user }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(product.util.updateQueryData('getProductById', { id }, (draft) => {draft[id].loved++;}));
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        removeProductLove: builder.mutation({
            async queryFn({ id, user }) {
                try {
                    const res = await removeProductLove(id, user);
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
            invalidatesTags: (result, error, { path }) => [{ type: 'loved', id: path }],
            async onQueryStarted({ id, user }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                    //*remove product from lovedProducts cash
                    dispatch(
                        product.util.updateQueryData('getNextLovedProducts', { user: user, count: 6 }, (draft) => {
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
        }),
        getProductLoveCount: builder.query({
            async queryFn({ id }) {
                try {
                    await queryFulfilled;

                    dispatch(product.util.updateQueryData('getProductById', { id }, (draft) => {draft[id].loved--;}));
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        //*rate
        isProductRated: builder.query({
            async queryFn({ id, user }) {
                try {
                    const res = await isProductRated(id, user);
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
            providesTags: (result, error, path) => [{ type: 'rate', id: path }],
        }),
        rateProduct: builder.mutation({
            async queryFn({ id, user, rate }) {
                try {
                    const res = await setProductRate(id, user, rate);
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
            invalidatesTags: (result, error, { path }) => [{ type: 'rate', id: path }],
            async onQueryStarted({ id, user, rate }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(product.util.updateQueryData('getProductById', { id }, (draft) => {
                        draft[id]["n-rate"]++;
                        draft[id]["sum-rate"] += rate;
                    }));
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        updateProductRate: builder.mutation({
            async queryFn({ id, user, rate, last }) {
                try {
                    const res = await updateProductRate(id, user, rate, last);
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
            invalidatesTags: (result, error, { path }) => [{ type: 'rate', id: path }],
            async onQueryStarted({ id, user, rate, last }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(product.util.updateQueryData('getProductById', { id }, (draft) => {
                        draft[id]["sum-rate"] -= last;
                        draft[id]["sum-rate"] += rate;
                    }));
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        removeProductRate: builder.mutation({
            async queryFn({ id, user, last }) {
                try {
                    const res = await removeProductRate(id, user, last);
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
            invalidatesTags: (result, error, { path }) => [{ type: 'rate', id: path }],
            async onQueryStarted({ id, user, last }, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;

                    dispatch(product.util.updateQueryData('getProductById', { id }, (draft) => {
                        draft[id]["n-rate"]--;
                        draft[id]["sum-rate"] -= last;
                    }));
                } catch (error) {
                    return { error: error.messages }
                }
            },
        })
    })
});



export const { useGetNextProductsInfiniteQuery,useGetProductByIdQuery, useGetProductsByLimitQuery, useSearchProductQuery, useGetNextLovedProductsInfiniteQuery, useIsProductLovedQuery, useLoveProductMutation, useRemoveProductLoveMutation, useIsProductRatedQuery, useRateProductMutation, useUpdateProductRateMutation, useRemoveProductRateMutation } = product;
export const productReducers = product.reducer;
export const productMiddleware = product.middleware;
export default product;