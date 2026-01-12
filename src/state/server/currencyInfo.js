import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const currencyInfo = createApi({
    reducerPath: "currencyInfo",
    baseQuery: fetchBaseQuery({ baseUrl: "https://api.exchangerate-api.com/v4/latest/" }),//*env
    endpoints: (builder) => ({
        getCurrencyRates: builder.query({
            query: (params) => "/"+params.base,//*env defaultCurrency
        })
    })
})

export const { useGetCurrencyRatesQuery } = currencyInfo;
export const currencyInfoReducers = currencyInfo.reducer;
export const currencyInfoMiddleware = currencyInfo.middleware;
export default currencyInfo;