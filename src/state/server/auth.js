import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { emailPasswordLogin, logout } from "../../features/Auth/actions";

const auth = createApi({
    reducerPath: "auth",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        login: builder.mutation({
            async queryFn({ email, password, remember }) {
                try {
                    const res = await emailPasswordLogin(email, password, remember);
                    if (res.user) {
                        return { data: { id: res.user.uid, name: res.user.displayName, photo: res.user.photoURL, email: res.user.email, isEmailVerified: res.user.emailVerified } }
                    } else if (res.error) {
                        throw { message: res.error };
                    }
                } catch (error) {
                    return { error: error.message }
                }
            }
        }),
        logout: builder.mutation({
            async queryFn() {
                try {
                    await logout();
                    return { data: { success: true } };
                } catch (error) {
                    return { error: error.messages }
                }
            }
        })
    })
});


export const { useLoginMutation, useLogoutMutation } = auth;
export const authReducers = auth.reducer;
export const authMiddleware = auth.middleware;
export default auth;