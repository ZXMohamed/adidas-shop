import { createSlice } from "@reduxjs/toolkit";


const user = createSlice({
    name: "user",
    initialState: {
        id: null,
        email: null,
        isEmailVerified: false,
    },
    reducers: {
        setData: (state, action) => {
            state.id = action.payload.id;
            state.email = action.payload.email;
            state.isEmailVerified = action.payload.isEmailVerified;
        },
        emptyData: (state) => {
            state.id = null;
            state.email = null;
            state.isEmailVerified = null;
        }
    }
});

export const userReducers = user.reducer;
export const userActions = user.actions;
export default user;