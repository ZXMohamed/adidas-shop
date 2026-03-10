import { createSlice } from "@reduxjs/toolkit";


const ui = createSlice({
    name: "ui",
    initialState: {
        showLoginForm: false,
        showSignupUserInfo: false
    },
    reducers: {
        showLoginForm: (state, action) => {
            state.showLoginForm = action.payload.value;
        },
        showSignupUserInfo: (state, action) => {
            state.showSignupUserInfo = action.payload.value;
        }
    }
});


export const uiReducers = ui.reducer;
export const uiActions = ui.actions;
export default ui;