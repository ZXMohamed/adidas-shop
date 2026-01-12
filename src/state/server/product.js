import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getDataByLimit, search } from "../../features/products/actions";


const product = createApi({
    reducerPath: "product",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getByLimit: builder.query({
            async queryFn({ limit }) {
                try {
                    const res = await getDataByLimit(limit);
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.messages }
                }
            },
        }),
        search: builder.query({
            async queryFn({ searchString, filter }) {
                try {
                    const res = await search(searchString, filter);
                    if (res.exists()) {
                        return { data: res.val() }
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



export const { useGetByLimitQuery, useSearchQuery } = product;
export const productReducers = product.reducer;
export const productMiddleware = product.middleware;
export default product;