import { fakeBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { emailPasswordLogin, emailPasswordSignUp, forgetPassword, logout, verifyEmail } from "../../features/Auth/actions";

const auth = createApi({
    reducerPath: "auth",
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        emailPasswordSignUp: builder.mutation({
            async queryFn({ email, password, firstName, lastName, age, gender, country, state, photo }) {
                try {
                    const res = await emailPasswordSignUp(email, password, firstName, lastName, age, gender, country, state, photo);
                    if (res.credential.user) {//! no profile data
                        return { data: { id: res.user.uid, name: res.user.displayName, photo: res.user.photoURL, email: res.user.email, isEmailVerified: res.user.emailVerified } }
                    } else if (res.error) {
                        throw { message: res.error };
                    }
                } catch (error) {
                    return { error: error.message }
                }
            }
        }),
        emailPasswordLogin: builder.mutation({
            async queryFn({ email, password, remember }) {
                try {
                    const res = await emailPasswordLogin(email, password, remember);
                    if (res.user) {//! no profile data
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
        }),
        forgetPassword: builder.mutation({
            async queryFn({ email }) {
                try {
                    const res = await forgetPassword(email);console.log(res);
                    return { data: {success:true} }
                    // if (!res) {//!hjhj
                    // } else if (res.error) {
                    //     // throw { message: res.error };
                    // }
                } catch (error) {
                    return { error: error.message }
                }
            }
        }),
        verifyEmail: builder.mutation({
            async queryFn({ email }) {
                try {
                    const res = await verifyEmail(email);console.log(res);
                    return { data: {success:true} }
                    // if (!res) {//!hjhj
                    // } else if (res.error) {
                    //     // throw { message: res.error };
                    // }
                } catch (error) {
                    return { error: error.message }
                }
            }
        }),
    })
});


export const { useLogoutMutation, useEmailPasswordLoginMutation, useEmailPasswordSignUpMutation, useForgetPasswordMutation, useVerifyEmailMutation } = auth;
export const authReducers = auth.reducer;
export const authMiddleware = auth.middleware;
export default auth;