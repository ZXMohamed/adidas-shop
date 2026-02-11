import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const currencyInfo = createApi({
    reducerPath: "currencyInfo",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_CURRENCY_API }),
    endpoints: (builder) => ({
        getCurrencyRates: builder.query({
            query: (params) => "/"+params.base,
        })
    })
})

export const { useGetCurrencyRatesQuery } = currencyInfo;
export const currencyInfoReducers = currencyInfo.reducer;
export const currencyInfoMiddleware = currencyInfo.middleware;
export default currencyInfo;