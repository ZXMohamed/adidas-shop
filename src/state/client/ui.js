import { createSlice } from "@reduxjs/toolkit";


const ui = createSlice({
    name: "ui",
    initialState: {
        showLoginForm: false,
        filterMenu: true
    },
    reducers: {
        showLoginForm: (state, action) => {
            state.showLoginForm = action.payload.value;
        },
        ToggleFilterMenu: (state, action) => { 
            state.filterMenu = action.payload.value;
        }
    }
});


export const uiReducers = ui.reducer;
export const uiActions = ui.actions;
export default ui;