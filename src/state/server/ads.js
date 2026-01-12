import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getData } from "../../features/ads/actions";

const ads = createApi({
    reducerPath: "ads",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getAds: builder.query({
            async queryFn() {
                try {
                    const res = await getData();
                    if (res.exists()) {
                        return { data: res.val() }
                    } else {
                        return { data: null }
                    }
                } catch (error) {
                    return { error: error.message }
                }
            }
        })
    })
})

export const{ useGetAdsQuery } = ads;
export const adsReducers = ads.reducer;
export const adsMiddleware = ads.middleware;
export default ads;