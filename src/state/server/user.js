import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { getUserPublicDataById } from "../../features/user/actions";


const users = createApi({
    reducerPath: "users",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getUserById: builder.query({
            async queryFn({ id }) {
                try {
                    const res = await getUserPublicDataById(id);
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



export const { useGetUserByIdQuery } = users;
export const usersReducers = users.reducer;
export const usersMiddleware = users.middleware;
export default users;