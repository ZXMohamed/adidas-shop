import { createSlice } from "@reduxjs/toolkit";


const user = createSlice({
    name: "user",
    initialState: {
        id: null,
        photo: null,
        data: null
    },
    reducers: {
        Login: (state, action) => {
            state.id = action.payload.id;
            state.data = action.payload.data;
            state.photo = action.payload.photo;
        },
        Logout: (state) => {
            state.id = null;
            state.data = null;
            state.photo = null;
        }
    }
});

export const userReducers = user.reducer;
export const userActions = user.actions;
export default user;