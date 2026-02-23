import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { isLoved, love, removeLove } from "../../features/products/actions";

const loved = createApi({
    reducerPath: "loved",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        isLoved: builder.query({
            async queryFn({ id, user }) {
                try {
                    const res = await isLoved(id, user);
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
        love: builder.mutation({
            async queryFn({ id, user }) {
                try {
                    const res = await love(id, user);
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
        }),
        removeLove: builder.mutation({
            async queryFn({ id, user }) {
                try {
                    const res = await removeLove(id, user);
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
        })
    })
});

export const { useLazyIsLovedQuery, useLoveMutation, useRemoveLoveMutation } = loved;
export const loveReducers = loved.reducer;
export const loveMiddleware = loved.middleware;
export default loved;
