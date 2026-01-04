import { createSlice } from "@reduxjs/toolkit";


const ui = createSlice({
    name: "ui",
    initialState: {
        loginForm: false,
        savesPage: false,
        savesPageType: "loved",
        waitPage: false,
        toast: false,
        toastText: "",
        toastTitle: "",
        filterMenu: true
    },
    reducers: {
        ToggleLoginForm: (state, action) => {
            state.loginForm = action.payload.value;
        },
        ToggleSavesPage: (state, action) => { 
            state.savesPage = action.payload.value;
            state.savesPageType = action.payload.type;
        },
        ToggleWaitPage: (state, action) => { 
            state.waitPage = action.payload.value;
        },
        ToggleToast: (state, action) => { 
            state.toast = action.payload.value;
            state.toastText = action.payload.text;
            state.toastTitle = action.payload.title;
        },
        ToggleFilterMenu: (state, action) => { 
            state.filterMenu = action.payload.value;
        }
    }
});


export const uiReducers = ui.reducer;
export const uiActions = ui.actions;
export default ui;