import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { getPartners } from "../../features/partners/actions";

const partners = createApi({
    reducerPath: "partners",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getPartners: builder.query({
            async queryFn() {
                try {
                    const res = await getPartners();
                    if (res.error) {
                        throw res.error
                    } else {                        
                        if (res.exists()) {
                            return { data: res.val() }
                        } else {
                            return { data: null }
                        }
                    }
                } catch (error) {
                    return { error: error.message }
                }
            }
        })
    })
});

export const { useGetPartnersQuery } = partners;
export const partnersReducers = partners.reducer;
export const partnersMiddleware = partners.middleware;
export default partners;