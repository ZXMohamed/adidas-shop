import { createSlice } from "@reduxjs/toolkit";


const user = createSlice({
    name: "user",
    initialState: {
        id: null,
        name: null,
        photo: null,
        email: null,
        isEmailVerified: false,
    },
    reducers: {
        setData: (state, action) => {
            state.id = action.payload.id;
            state.name = action.payload.name;
            state.photo = action.payload.photo;
            state.email = action.payload.email;
            state.isEmailVerified = action.payload.isEmailVerified;
        },
        emptyData: (state) => {
            state.id = null;
            state.name = null;
            state.photo = null;
            state.email = null;
            state.isEmailVerified = null;
        }
    }
});

export const userReducers = user.reducer;
export const userActions = user.actions;
export default user;