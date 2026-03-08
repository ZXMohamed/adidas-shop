import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getProductById, getProductsByLimit, search, isProductLoved, loveProduct, removeProductLove, getProductLoveCount, isProductRated, setProductRate, updateProductRate, removeProductRate, getProductRate, getNextProducts } from "../../features/products/actions";


const product = createApi({
    reducerPath: "product",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getProductById: builder.mutation({
            async queryFn({ id }) {
                try {
                    const res = await getProductById(id);
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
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
        isProductLoved: builder.query({
            async queryFn({ id, user }) {
                try {
                    const res = await isProductLoved(id, user);
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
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
                    if (res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'loved', id: path }],
        }),
        removeProductLove: builder.mutation({
            async queryFn({ id, user }) {
                try {
                    const res = await removeProductLove(id, user);
                    if(res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'loved', id: path }],
        }),
        getProductLoveCount: builder.query({
            async queryFn({ id }) {
                try {
                    const res = await getProductLoveCount(id);console.log(res.val());
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        }),
        //*rate
        isProductRated: builder.query({
            async queryFn({ id, user }) {
                try {
                    const res = await isProductRated(id, user);
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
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
                    if (res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'rate', id: path }],
        }),
        updateProductRate: builder.mutation({
            async queryFn({ id, user, rate, last }) {
                try {
                    const res = await updateProductRate(id, user, rate, last);
                    if (res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'rate', id: path }],
        }),
        removeProductRate: builder.mutation({
            async queryFn({ id, user, last }) {
                try {
                    const res = await removeProductRate(id, user, last);
                    if (res)
                        return { data: { success: true } }
                    else
                        throw "check params"
                } catch (error) {
                    return { error: error.messages }
                }
            },
            invalidatesTags: (result, error, { path }) => [{ type: 'rate', id: path }],
        }),
        getProductRateValue: builder.query({
            async queryFn({ id }) {
                try {
                    const res = await getProductRate(id); console.log(res);
                    if (res["n-rate"].exists() && res["sum-rate"].exists()) {
                        return {
                            data: {
                                ["n-rate"]: res["n-rate"].val(),
                                ["sum-rate"]: res["sum-rate"].val()
                            }
                        }
                    } else {
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            }
        })
    })
});



export const { useGetProductByIdMutation, useGetProductsByLimitQuery, useGetNextProductsInfiniteQuery, useSearchProductQuery, useIsProductLovedQuery, useLoveProductMutation, useRemoveProductLoveMutation, useLazyGetProductLoveCountQuery, useLazyIsProductRatedQuery, useRateProductMutation, useUpdateProductRateMutation, useRemoveProductRateMutation, useLazyGetProductRateValueQuery } = product;
export const productReducers = product.reducer;
export const productMiddleware = product.middleware;
export default product;